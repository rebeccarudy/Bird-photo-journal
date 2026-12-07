// ---------- Taxonomic order ----------

let taxonomy = null;

async function loadTaxonomy() {
  if (taxonomy) return taxonomy;
  taxonomy = {};
  try {
    const text = await (await fetch("taxonomy.csv")).text();
    const lines = text.trim().split(/\r?\n/);
    const nameCol = splitCSV(lines[0]).indexOf("COMMON_NAME");
    lines.slice(1).forEach((line, i) => {
      const name = splitCSV(line)[nameCol];
      if (name) taxonomy[name.toLowerCase()] = i;
    });
  } catch (e) {
    console.warn("Could not load taxonomy.csv, sorting alphabetically.", e);
  }
  return taxonomy;
}

function splitCSV(line) {
  const out = [];
  let cur = "";
  let inQuotes = false;
  for (const ch of line) {
    if (ch === '"') inQuotes = !inQuotes;
    else if (ch === "," && !inQuotes) { out.push(cur); cur = ""; }
    else cur += ch;
  }
  out.push(cur);
  return out;
}

function taxonRank(name) {
  const r = taxonomy[name.toLowerCase()];
  return r === undefined ? Infinity : r;
}

function compareTaxonomic(nameA, nameB) {
  const a = taxonRank(nameA);
  const b = taxonRank(nameB);
  if (a === b) return nameA.localeCompare(nameB);
  return a < b ? -1 : 1;
}

// ---------- Helpers ----------

function getParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}

function formatDate(dateString) {
  if (!dateString) return "";
  const d = new Date(dateString + "T00:00:00");
  return d.toLocaleDateString("en-US", { dateStyle: "medium" });
}

function slugify(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function paragraphs(text) {
  return (text || "")
    .trim()
    .split(/\n\s*\n/)
    .filter(p => p)
    .map(p => `<p>${p}</p>`)
    .join("");
}

function main() {
  return document.querySelector("main");
}

// ---------- Home: regions grouped by country ----------

function speciesCount(item) {
  const names = new Set();
  const collect = it => it.children
    ? it.children.forEach(collect)
    : it.birds.forEach(b => names.add(b.name));
  collect(item);
  return names.size;
}

function regionLinkHTML(r) {
  return `<a href="region.html?id=${r.id}">${r.name}</a>`;
}

function renderSubregions(items) {
  return `<ul>${items.map(item => item.children
    ? `<li>${item.name} (${speciesCount(item)} species)${renderSubregions(item.children)}</li>`
    : `<li>${regionLinkHTML(item)} (${item.birds.length} species)</li>`
  ).join("")}</ul>`;
}

function renderHome() {
  const countries = regionTree.map(item => `
    <h3 class="country">
      ${item.children ? item.name : regionLinkHTML(item)}
      <span class="count">(${speciesCount(item)} species)</span>
    </h3>
    ${item.children ? renderSubregions(item.children) : ""}
  `).join("");

  main().innerHTML = `
    <h1>My Bird Journal</h1>
    <h2>Regions</h2>
    ${countries}
  `;
}

// ---------- One region: its birds ----------

async function renderRegion() {
  await loadTaxonomy();
  const region = regions.find(r => r.id === getParam("id"));
  if (!region) {
    main().innerHTML = "<p>Region not found.</p>";
    return;
  }
  document.title = region.name + " | Bird Journal";

  const birds = [...region.birds].sort((a, b) => compareTaxonomic(a.name, b.name));

  const cards = birds.map(b => {
    const meta = [formatDate(b.date), b.location].filter(x => x).join(" · ");

    const photos = (b.photos || []).map(p => `
      <figure>
        <a href="${p.src}" target="_blank">
          <img src="${p.src}" alt="${p.caption || b.name}" loading="lazy">
        </a>
        ${p.caption || p.details ? `
          <figcaption>
            ${p.caption ? `<span class="caption">${p.caption}</span>` : ""}
            ${p.details ? `<span class="details">${p.details}</span>` : ""}
          </figcaption>
        ` : ""}
      </figure>
    `).join("");

    return `
      <article class="bird" id="${slugify(b.name)}">
        <h2>${b.name}</h2>
        ${meta ? `<p class="meta">${meta}</p>` : ""}
        ${photos ? `<div class="photos">${photos}</div>` : ""}
        ${paragraphs(b.notes)}
      </article>
    `;
  }).join("");

  const breadcrumb = region.path && region.path.length
    ? `<p class="meta">${region.path.join(" › ")}</p>`
    : "";

  main().innerHTML = `
    ${breadcrumb}
    <h1>${region.name}</h1>
    ${region.description ? `<p>${region.description}</p>` : ""}
    <p><strong>${birds.length} species</strong></p>
    ${cards || "<p>No birds yet.</p>"}
  `;

  if (location.hash) {
    const target = document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView();
  }
}

// ---------- Life list: all species across all regions ----------

async function renderLifeList() {
  await loadTaxonomy();
  const species = {};

  for (const r of regions) {
    for (const b of r.birds) {
      if (!species[b.name]) {
        species[b.name] = { name: b.name, regions: [] };
      }
      species[b.name].regions.push(r);
    }
  }

  const lifeList = Object.values(species).sort((a, b) =>
    compareTaxonomic(a.name, b.name)
  );

  const rows = lifeList.map((s, i) => {
    const links = s.regions
      .map(r => `<a href="region.html?id=${r.id}#${slugify(s.name)}">${r.name}</a>`)
      .join(", ");
    return `
      <tr>
        <td>${i + 1}</td>
        <td>${s.name}</td>
        <td>${links}</td>
      </tr>
    `;
  }).join("");

  const unmatched = Object.keys(taxonomy).length
    ? lifeList.filter(s => taxonRank(s.name) === Infinity).map(s => s.name)
    : [];
  const warning = unmatched.length
    ? `<p class="meta">Not found in taxonomy (check spelling): ${unmatched.join(", ")}</p>`
    : "";

  main().innerHTML = `
    <h1>Life List: ${lifeList.length} species</h1>
    ${warning}
    <table>
      <tr><th>#</th><th>Species</th><th>Seen in</th></tr>
      ${rows}
    </table>
  `;
}


// ---------- All birds: every species with photos, taxonomic order ----------

async function renderAllBirds() {
  await loadTaxonomy();

  // Combine each species across all regions
  const species = {};
  for (const r of regions) {
    for (const b of r.birds) {
      if (!species[b.name]) {
        species[b.name] = { name: b.name, photos: [], notes: [], regions: [] };
      }
      const s = species[b.name];
      s.photos.push(...(b.photos || []));
      if (b.notes) s.notes.push(b.notes);
      s.regions.push(r);
    }
  }

  const allBirds = Object.values(species).sort((a, b) =>
    compareTaxonomic(a.name, b.name)
  );

  const cards = allBirds.map(s => {
    const photos = s.photos.map(p => `
      <figure>
        <a href="${p.src}" target="_blank">
          <img src="${p.src}" alt="${p.caption || s.name}" loading="lazy">
        </a>
        ${p.caption || p.details ? `
          <figcaption>
            ${p.caption ? `<span class="caption">${p.caption}</span>` : ""}
            ${p.details ? `<span class="details">${p.details}</span>` : ""}
          </figcaption>
        ` : ""}
      </figure>
    `).join("");

    return `
      <article class="bird" id="${slugify(s.name)}">
        <h2>${s.name}</h2>
        ${photos ? `<div class="photos">${photos}</div>` : ""}
        ${s.notes.map(paragraphs).join("")}
      </article>
    `;
  }).join("");

  main().innerHTML = `
    <h1>All Birds: ${allBirds.length} species</h1>
    ${cards || "<p>No birds yet.</p>"}
  `;

  if (location.hash) {
    const target = document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView();
  }
}