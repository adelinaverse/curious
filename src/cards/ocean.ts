// Ocean Mysteries cards. Copy any card below to make a new one.
import type { Card } from '../types';

export const ocean: Card[] = [
  {
    id: "milky-seas",
    theme: "ocean",
    truth: "established",
    hook: "Sometimes a patch of ocean the size of a country glows white all night.",
    body: "Sailors called them milky seas: calm water glowing a soft, steady white from horizon to horizon. The light comes from huge numbers of glowing bacteria, mostly Vibrio harveyi. In 2019, satellites watched one off Java that covered more than 100,000 square kilometres, about the size of Iceland, and lasted over 40 nights.",
    deeper: [
      { title: "Seen from space", body: "In 2005, Steven Miller and colleagues matched satellite images with a ship's report. The SS Lima had sailed through a glowing sea off Somalia on 25 January 1995. The satellite showed a patch of about 15,400 square kilometres." },
      { title: "Why they glow together", body: "These bacteria only switch on their light when they are packed together in huge numbers. They sense each other through a chemical signal, a process called quorum sensing." },
      { title: "In famous books", body: "Jules Verne's crew in Twenty Thousand Leagues Under the Seas sail through a sea of milk. Herman Melville also wrote one into Moby-Dick." },
    ],
    learn: [
      { step: "Not like sparkling waves", body: "Most glowing water flashes when you splash it, thanks to tiny algae called dinoflagellates. Milky seas are different. They glow steadily, even when nothing disturbs them.", branches: ["How bioluminescence works"] },
      { step: "Where they happen", body: "Most sightings come from the northwest Indian Ocean, with many more around Java. Records list 235 sightings between 1915 and 1993." },
    ],
    quiz: [
      { q: "What makes a milky sea glow?", options: ["Moonlight on foam", "Glowing bacteria", "Volcanic gas"], answer: 1, why: "Vast numbers of luminous bacteria, mostly Vibrio harveyi, give off the light." },
      { q: "Roughly how big was the 2019 milky sea off Java?", options: ["The size of a football pitch", "The size of London", "The size of Iceland"], answer: 2, why: "It covered more than 100,000 square kilometres." },
    ],
    sources: [
      { label: "Milky seas effect, Wikipedia", url: "https://en.wikipedia.org/wiki/Milky_seas_effect" },
      { label: "What causes swaths of the ocean to glow, Smithsonian", url: "https://www.smithsonianmag.com/science-nature/what-causes-swaths-of-the-ocean-to-glow-a-magnificent-milky-green-180980296/" },
    ],
  },
  {
    id: "whale-fall",
    theme: "ocean",
    truth: "established",
    hook: "When a whale dies, its body can feed life on the deep seafloor for decades.",
    body: "A dead whale that sinks to the deep sea becomes a whole world for other creatures. Scavengers strip the flesh first, then smaller animals move in, and finally bacteria feed on the oils inside the bones. That last stage alone can last 50 years or more.",
    deeper: [
      { title: "Worms that eat bone", body: "Osedax worms have no mouth or gut. They release acid to dissolve whale bone and take in the nutrients locked inside." },
      { title: "Found by accident", body: "In 1987, a team led by Craig Smith was diving in the submersible Alvin in the Catalina Basin off California. At about 1,240 metres down, they came across a whale skeleton covered in life." },
      { title: "A feast in the dark", body: "Hagfish and sleeper sharks arrive first. Together they can eat 40 to 60 kilograms of flesh a day." },
    ],
    learn: [
      { step: "Four stages", body: "Scientists describe mobile scavengers, then opportunists that colonise the bones and mud, then bacteria that live on chemicals from the bones. Some suggest a final reef stage, when bare bones become a home for filter feeders.", branches: ["Life at hydrothermal vents"] },
      { step: "Stepping stones", body: "Most whale falls lie deeper than 1,000 metres. They give deep-sea creatures rich islands of food in a place where food is very scarce." },
    ],
    quiz: [
      { q: "What do Osedax worms feed on?", options: ["Whale bones", "Seaweed", "Plankton"], answer: 0, why: "They dissolve bone with acid and absorb the nutrients inside." },
      { q: "Which stage of a whale fall lasts longest?", options: ["Scavengers eating flesh", "Bacteria feeding on bone oils", "Crabs cleaning the skin"], answer: 1, why: "Bacteria breaking down the fats in the bones can keep going for 50 years or more." },
    ],
    sources: [
      { label: "Whale fall, Wikipedia", url: "https://en.wikipedia.org/wiki/Whale_fall" },
    ],
  },
  {
    id: "draupner-wave",
    theme: "ocean",
    truth: "established",
    hook: "Sailors' tales of monster waves were long doubted. Then, in 1995, a laser measured one.",
    body: "On 1 January 1995, a gas platform in the North Sea recorded a single wave 25.6 metres high. The waves around it were about 12 metres. It was the first rogue wave ever caught by a measuring instrument, and it changed how scientists think about the sea.",
    deeper: [
      { title: "Where it hit", body: "The Draupner platform stands in the North Sea, about 160 kilometres southwest of the southern tip of Norway. A laser pointing down from its underside measured the water's surface." },
      { title: "Beyond the design", body: "The platform was built to survive a once in 10,000 years wave, predicted at about 20 metres. The rogue wave was taller, yet it caused only minor damage." },
    ],
    learn: [
      { step: "What makes a wave rogue", body: "A rogue wave is far taller than the waves around it, usually more than twice the typical height of the biggest waves in that sea.", branches: ["Why rogue waves form"] },
      { step: "Old stories, new respect", body: "Before Draupner, many experts thought such waves were extremely rare or exaggerated. The measurement helped show they are a real, natural part of the ocean." },
    ],
    quiz: [
      { q: "How tall was the Draupner wave?", options: ["About 8 metres", "About 25 metres", "About 60 metres"], answer: 1, why: "It reached 25.6 metres from trough to crest." },
    ],
    sources: [
      { label: "Draupner wave, Wikipedia", url: "https://en.wikipedia.org/wiki/Draupner_wave" },
    ],
  },
  {
    id: "coelacanth",
    theme: "ocean",
    truth: "established",
    hook: "A fish thought to have died out with the dinosaurs turned up in a fishing net in 1938.",
    body: "Scientists knew coelacanths only from fossils and believed they had vanished more than 60 million years ago. Then, on 22 December 1938, a trawler off South Africa caught one. A young museum curator, Marjorie Courtenay-Latimer, spotted it among the catch and knew it was something special.",
    deeper: [
      { title: "Not a shadow of a doubt", body: "She sent a sketch to the fish expert J. L. B. Smith. When he finally saw the fish in February 1939, he later wrote that there was not a shadow of a doubt about what it was." },
      { title: "A name that honours her", body: "Smith named it Latimeria chalumnae, after Courtenay-Latimer and the Chalumna River, near where it was caught." },
      { title: "A second species", body: "In 1997, a coelacanth turned up at a fish market in Sulawesi, Indonesia, thousands of kilometres away. It proved to be a separate species." },
    ],
    learn: [
      { step: "A long wait", body: "It took 14 more years to find a second living coelacanth. It was caught off the Comoro Islands in 1952.", branches: ["Other 'living fossils'"] },
      { step: "Spotted at a market", body: "The Indonesian coelacanth was noticed by Arnaz Mehta Erdmann and Mark Erdmann. It was later named Latimeria menadoensis." },
    ],
    quiz: [
      { q: "Who first spotted the living coelacanth?", options: ["A museum curator", "A navy diver", "A university professor"], answer: 0, why: "Marjorie Courtenay-Latimer, curator of the East London Museum, noticed it in a trawler's catch." },
    ],
    sources: [
      { label: "Marjorie Courtenay-Latimer, Wikipedia", url: "https://en.wikipedia.org/wiki/Marjorie_Courtenay-Latimer" },
      { label: "Coelacanths, Natural History Museum", url: "https://www.nhm.ac.uk/discover/coelacanths-the-fish-that-outdid-the-loch-ness-monster.html" },
    ],
  },
  {
    id: "brine-pools",
    theme: "ocean",
    truth: "established",
    hook: "There are lakes at the bottom of the sea, with their own shorelines.",
    body: "In some places, water three to eight times saltier than the ocean pools on the seafloor. It is so dense it does not mix, so it forms a lake with a clear surface and a shore. The brine has no oxygen, and animals that swim in can be overcome before they get back out.",
    deeper: [
      { title: "Where the salt comes from", body: "In the Gulf of Mexico, the salt comes from thick layers laid down when an ancient sea dried out in the Jurassic. Some layers are up to 8 kilometres thick." },
      { title: "Life on the shore", body: "Dense beds of mussels line the edges of some brine pools. Bacteria in their gills live on methane seeping from below, and the mussels live off the bacteria." },
    ],
    learn: [
      { step: "Small and huge", body: "Brine pools can be less than a metre across. The Orca Basin in the Gulf of Mexico covers about 120 square kilometres.", branches: ["Cold seeps and their life"] },
      { step: "A natural museum", body: "Animals that die in the brine can stay preserved for years, because almost nothing can live in it to break them down." },
    ],
    quiz: [
      { q: "Why doesn't a brine pool mix with the sea above it?", options: ["It is frozen", "It is much denser", "It is covered by rock"], answer: 1, why: "Its heavy, salty water sinks and stays separate, forming a surface and a shoreline." },
    ],
    sources: [
      { label: "Brine pool, NOAA Ocean Explorer", url: "https://oceanexplorer.noaa.gov/explorations/02mexico/background/brinepool/brinepool.html" },
      { label: "Brine pool, Wikipedia", url: "https://en.wikipedia.org/wiki/Brine_pool" },
    ],
  },
  {
    id: "52-hertz-whale",
    theme: "ocean",
    truth: "debated",
    hook: "One whale sings at a pitch no other whale seems to use.",
    body: "Since 1989, US Navy underwater microphones have picked up a whale calling at about 52 hertz. Blue and fin whales usually call far lower, around 15 to 25 hertz. No one has ever seen this whale, and the press named it the loneliest whale in the world.",
    deeper: [
      { title: "What it might be", body: "Scientists at the Woods Hole Oceanographic Institution suggested it could be a whale with an unusual body, or a hybrid of two species, perhaps a blue and a fin whale. Its species is still unknown." },
      { title: "Is it really lonely?", body: "We cannot know how a whale feels. The researchers noted it has survived for years and seems to be grown up, so it is probably healthy. Other whales may well hear it, even if they do not answer in kind." },
      { title: "Maybe not alone", body: "Recordings from sensors off California in 2010 hinted that more than one whale may be calling at 52 hertz." },
    ],
    learn: [
      { step: "Listening for submarines", body: "The calls were found with SOSUS, a network of hydrophones built to track submarines. After the Cold War, the Navy let whale scientists like William Watkins use it.", branches: ["How whales communicate"] },
      { step: "Twelve years of tracking", body: "In 2004, Watkins and his team published twelve years of tracking. The whale showed up each year from August to December and travelled 30 to 70 kilometres a day." },
    ],
    quiz: [
      { q: "Why is the 52-hertz whale unusual?", options: ["It sings much higher than similar whales", "It never surfaces", "It lives in fresh water"], answer: 0, why: "Blue and fin whales usually call around 15 to 25 hertz, far below 52." },
      { q: "What system first picked up its calls?", options: ["Weather satellites", "A Navy submarine-tracking network", "Fishing sonar"], answer: 1, why: "The US Navy's SOSUS hydrophones, opened up to scientists after the Cold War." },
    ],
    sources: [
      { label: "52-hertz whale, Wikipedia", url: "https://en.wikipedia.org/wiki/52-hertz_whale" },
      { label: "A lone voice crying in the watery wilderness, WHOI Oceanus", url: "https://www.whoi.edu/oceanus/feature/a-lone-voice-crying-in-the-watery-wilderness/" },
    ],
  },
  {
    id: "vents-origin-of-life",
    theme: "ocean",
    truth: "debated",
    hook: "Did life begin at hot springs on the ocean floor?",
    body: "In 1977, scientists in the submersible Alvin found vents on the Pacific seafloor teeming with life, far from any sunlight. Since then, some researchers have argued that the first life on Earth arose at vents like these. Others think it began on land, and the question is still wide open.",
    deeper: [
      { title: "The case for", body: "Vents mix hydrogen, carbon dioxide and minerals, the raw ingredients of life's chemistry. Biochemist Nick Lane and colleagues argue that natural energy gradients at gentler, alkaline vents could have powered the first cells." },
      { title: "The case against", body: "Critics say the heat at many vents would break apart fragile molecules. Vents also lack the wet and dry cycles found in pools on land, which may help early molecules join up and form little bubbles like cell walls." },
      { title: "Hotter than boiling", body: "Black smoker vents, first seen in 1979, can release water hotter than 400°C. The huge pressure of the deep sea stops it from boiling." },
    ],
    learn: [
      { step: "Life without sunlight", body: "At vents, bacteria make food from chemicals instead of light. Tube worms, clams and shrimp depend on them.", branches: ["Whale falls and other deep-sea oases"] },
      { step: "The iron-sulfur idea", body: "The chemist Günter Wächtershäuser proposed that life's first chemistry happened on the surfaces of iron and sulfur minerals, like those found at vents." },
    ],
    quiz: [
      { q: "When were life-filled hydrothermal vents first discovered?", options: ["1877", "1937", "1977"], answer: 2, why: "Scientists in Alvin found them near the Galápagos in 1977." },
    ],
    sources: [
      { label: "Hydrothermal vent, Wikipedia", url: "https://en.wikipedia.org/wiki/Hydrothermal_vent" },
      { label: "Origins of life may have begun at underwater vents, Yale E360", url: "https://e360.yale.edu/digest/origins-of-life-on-earth-may-have-begun-at-underwater-vents" },
    ],
  },
  {
    id: "seafloor-unmapped",
    theme: "ocean",
    truth: "established",
    hook: "Less than a third of the seafloor has been mapped in detail.",
    body: "We have sharp maps of the Moon and Mars, but most of the floor of our own ocean has only been estimated from space. When a project called Seabed 2030 began in 2017, just 6% had been mapped to modern standards. By 2025 that had grown to about 27%.",
    deeper: [
      { title: "Who is doing it", body: "Seabed 2030 is a partnership between the Nippon Foundation and GEBCO, the General Bathymetric Chart of the Oceans. More than 185 organisations share data." },
      { title: "A whole subcontinent in a year", body: "In the year to mid 2025, about 4 million square kilometres of new seafloor data were added, roughly the size of the Indian subcontinent." },
    ],
    learn: [
      { step: "How it is mapped", body: "Ships use sonar, bouncing sound off the seafloor to measure depth. Satellites can only give a blurry picture, from tiny bumps in the sea surface.", branches: ["What lies in the deep"] },
      { step: "Free for everyone", body: "All the data goes into the GEBCO map, which anyone can download." },
    ],
    quiz: [
      { q: "How much of the seafloor was mapped in detail when Seabed 2030 started?", options: ["About 6%", "About 50%", "About 90%"], answer: 0, why: "Only about 6% was mapped to modern standards in 2017." },
    ],
    sources: [
      { label: "27.3% of the ocean floor now mapped, Nippon Foundation", url: "https://tnfsa.nippon-foundation.or.jp/news/2756701" },
      { label: "Seabed 2030 mission", url: "https://seabed2030.org/our-mission/" },
    ],
  },
];
