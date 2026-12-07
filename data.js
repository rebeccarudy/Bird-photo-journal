// ===== Helper functions =====

// photo(filename, details, caption)  - caption is optional
const photo = (file, details, caption = "") => ({
  src: `photos/${file}`,
  details,
  caption
});

// bird(name, [photos], notes)  - notes are optional
const bird = (name, photos, notes = "") => ({ name, photos, notes });

// region(id, name, [birds], description)  - description is optional
const region = (id, name, birds, description = "") => ({ id, name, description, birds });

// group(id, name, [regions or groups])
const group = (id, name, children) => ({ id, name, children });


// ===== Data (nested) =====

const regionTree = [

  group("usa", "United States", [

    region("california", "California", [
      bird("Great egret", [
        photo("greategret.png", "Richardson Bay · Nov 29, 2023"),
        photo("greategret1.JPG", "Point Reyes · June 8, 2025")
      ]),
      bird("Hermit thrush", [
        photo("hermitthrush.JPG", "Middleridge · Dec 11, 2024", "Woodside")
      ]),
      bird("Hutton's vireo", [
        photo("huttonsvireo.jpeg", "Middleridge · Oct 13, 2024")
      ]),

      bird("Common raven", [
        photo("commonraven.JPG", "Santa Cruz Island · Feb 18, 2025")
      ]),
      bird("Cocos booby", [
        photo("cocosbooby.JPG", "Santa Cruz Island · Dec 6, 2026")
      ]),
      bird("White-crowned sparrow", [
        photo("whitecrownedsparrow.JPG", "Stanford · Dec 4, 2026")
      ]),
      bird("Great blue heron", [
        photo("greatblueheron.JPG", "Point Reyes · June 8, 2025")
      ]),
      bird("Red-winged blackbird", [
        photo("redwingedblackbird.JPG", "Point Reyes · June 8, 2025")
      ]),
      bird("Song sparrow", [
        photo("songsparrow.JPG", "Point Reyes · June 8, 2025")
      ]),
      bird("Acorn woodpecker", [
        photo("acornwoodpecker-melanistic.jpeg", "Mount Tamalpias State Park · May 25, 2026", "Melanistic")
      ]),
      bird("Western gull", [
        photo("westerngull.JPG", "Monterey · Nov 22, 2023")
      ]),
      bird("Black-necked stilt", [
        photo("blackneckedstilt.jpeg", "Richardson Bay · Nov 19, 2022")
      ]),
    ]),

    region("nebraska", "Nebraska", [
      bird("House finch", [
        photo("housefinch.png", "Lincoln · April 2, 2022")
      ], "Spark bird"),
    ]),

    region("newyork", "New York", [
      bird("Tufted titmouse", [
        photo("tuftedtitmouse.JPG", "Sapsucker Woods · April 13, 2025")
      ]),
      bird("Downy woodpecker", [
        photo("downywoodpecker.JPG", "Central Park · April 8, 2025")
      ]),
    ]),

    region("southdakota", "South Dakota", [
      bird("Eastern kingbird", [
        photo("easternkingbird.jpeg", "Badlands National Park · August 19, 2024")
      ]),
      bird("Mountain bluebird", [
        photo("mountainbluebird.jpeg", "Badlands National Park · August 17, 2024")
      ]),
      bird("Spotted sandpiper", [
        photo("spottedsandpiper.JPG", "Badlands National Park · August 17, 2024")
      ]),
      bird("American dipper", [
        photo("americandipper.jpeg", "Black Hills National Forest · August 11, 2024")
      ]),
    ]),

    region("hawaii", "Hawaii", [
      bird("Saffron finch", [
        photo("saffronfinch.jpeg", "Pu'uhonua o Hōnaunau · Dec 30, 2025")
      ]),
      bird("Java sparrow", [
        photo("javasparrow.jpeg", "Maui · Jan 4, 2024")
      ]),

    ]),

    region("florida", "Florida", [
      bird("Green heron", [
        photo("greenheron.JPG", "Everglades National Park · Mar 26, 2026")
      ]),
      bird("Osprey", [
        photo("osprey.jpg", "Everglades National Park · Mar 26, 2026")
      ]),
    ]),
    
    region("texas", "Texas", [
      bird("Juniper titmouse", [
        photo("junipertitmouse.jpeg", "Guadelupe Mountains National Park · Dec 25, 2022")
      ]),
    ]),



  ]),

  region("iceland", "Iceland", [
    bird("Arctic tern", [
      photo("arctictern.jpeg", "Vigur Island · June 24, 2024"),
      photo("arctictern1.JPG", "Vigur Island · June 24, 2024")
    ]),
    bird("Atlantic puffin", [
      photo("atlanticpuffin.jpeg", "Skálanes Nature Reserve · June 21, 2024")
    ]),
    bird("Harlequin duck", [
      photo("harlequinduck.jpeg", "Seyðisfjörður · June 21, 2024"),
      photo("harlequinduck1.JPG", "Seyðisfjörður · June 21, 2024")
    ]),
    bird("Common redshank", [
      photo("commonredshank.JPG", "Hrísey · June 19, 2024")
    ]),
    bird("Rock ptarmigan", [
      photo("rockptarmigan.JPG", "Hrísey · June 19, 2024")
    ]),
    bird("Black guillemot", [
      photo("blackguillemot.JPG", "Hrísey · June 19, 2024")
    ]),
    bird("Whimbrel", [
      photo("whimbrel.JPG", "Hrísey · June 24, 2024"),
      photo("whimbrel1.JPG", "Hrísey · June 24, 2024")
    ]),
  ]),

  region("canada", "Canada", [
    bird("American three-toed woodpecker", [
      photo("threetoedwoodpecker.jpeg", "Banff National Park · Aug 4, 2023"),
      photo("threetoedwoodpecker1.jpeg", "Banff National Park · Aug 4, 2023")
    ]),
    bird("Canada jay", [
      photo("canadajay.jpeg", "Banff National Park · Aug 8, 2023")
    ]),
    bird("Purple sandpiper", [
      photo("purplesandpiper.JPG", "Nunavut · Sep 9, 2026"),
    ]),
    bird("Dovekie", [
      photo("dovekie.JPG", "Qikiqtaaluk · Sep 14, 2026")
    ]),
  ]), 


  region("australia", "Australia", [
    bird("Rainbow bee-eater", [
      photo("rainbowbeeeater.jpeg", "Nitmiluk National Park · July 4, 2023")
    ]),
    bird("Olive-backed Oriole", [
      photo("olivebackedoriole.JPG", "Nitmiluk National Park · July 4, 2023")
    ]),
    bird("Mistletoebird", [
      photo("mistletoebird.jpg", "Nitmiluk National Park · July 5, 2023")
    ]),
    bird("Shining flycatcher", [
      photo("shiningflycatcher.jpeg", "Nitmiluk National Park · July 5, 2023")
    ]),
    bird("Galah", [
      photo("galah.jpg", "Nitmiluk National Park · July 5, 2023")
    ]),
    bird("Blue-faced honeyeater", [
      photo("bluefacedhoneyeater.jpg", "Darwin · July 1, 2023")
    ]),
    bird("Black-necked stork", [
      photo("blackneckedstork.jpeg", "Kakadu National Park · July 1, 2023")
    ]),
    bird("Rockwarbler", [
      photo("rockwarbler.jpg", "Sydney · July 10, 2023")
    ]),    
    bird("Eastern yellow robin", [
      photo("easternyellowrobin.jpeg", "Sydney · July 10, 2023")
    ]),
    bird("Bush stone-curlew", [
      photo("bushstonecurlew.JPG", "Queensland · June 26, 2023"),
      photo("bushstonecurlew1.JPG", "Queensland · June 26, 2023")
    ]),
    bird("Silver gull", [
      photo("silvergull.JPG", "Queensland · June 26, 2023")
    ]),
    bird("Wompoo fruit dove", [
      photo("wompoofruitdove.jpeg", "Daintree National Park · June 26, 2023")
    ]),
    bird("Diamond dove", [
      photo("diamonddove.JPG", "Darwin · July 3, 2023")
    ]),

  ]),
];


// ===== Flat list (used by region pages and the life list) =====

const flatten = (items, path = []) =>
  items.flatMap(item =>
    item.children
      ? flatten(item.children, [...path, item.name])
      : [{ ...item, path }]
  );

const regions = flatten(regionTree);