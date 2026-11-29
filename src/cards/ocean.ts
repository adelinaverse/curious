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
  {
    id: "denmark-strait-cataract",
    theme: "ocean",
    truth: "established",
    hook: "The world's biggest waterfall is hidden under the sea, between Greenland and Iceland.",
    body: "Under the Denmark Strait, icy water from the Nordic Seas meets warmer Atlantic water. Being colder and denser, it sinks and pours down a huge slope in the seabed, falling about 3.5 kilometres in all. That is over three times the height of Angel Falls, the tallest waterfall on land.",
    deeper: [
      { title: "A river of water inside water", body: "NOAA estimates the flow at well over 3.5 million cubic metres every second. Wikipedia's article gives a slightly lower figure, around 3.2 million. Either way, it dwarfs any river on land." },
      { title: "Slow and wide", body: "This is no thundering cascade. The water moves at about half a metre per second down a gentle slope, across a front roughly 480 kilometres wide." },
      { title: "Carved by ice", body: "Live Science reports that glaciers shaped the drop between about 17,500 and 11,500 years ago." },
    ],
    learn: [
      { step: "Why cold water sinks", body: "Cold water is denser than warm water, so when the two meet, the cold water slides underneath. The same rule drives currents across the whole planet.", branches: ["How ocean currents circle the globe"] },
      { step: "You would never see it", body: "The fall begins about 650 metres below the surface and ends near 3,000 metres deep. There is no splash and no spray at the top." },
    ],
    quiz: [
      { q: "What makes the water fall?", options: ["An undersea volcano", "Cold water is denser and sinks", "Strong winds at the surface"], answer: 1, why: "Frigid Nordic Seas water is denser than the Atlantic water it meets, so it sinks and flows down the slope." },
      { q: "How does its height compare with Angel Falls?", options: ["About the same", "Over three times taller", "Half as tall"], answer: 1, why: "The total drop is about 3.5 km, over three times Angel Falls." },
    ],
    sources: [
      { label: "What is the largest waterfall in the world? NOAA", url: "https://oceanservice.noaa.gov/facts/largest-waterfall.html" },
      { label: "Denmark Strait overflow, Wikipedia", url: "https://en.wikipedia.org/wiki/Denmark_Strait_overflow" },
      { label: "Denmark Strait cataract, Live Science", url: "https://www.livescience.com/planet-earth/rivers-oceans/denmark-strait-cataract-the-worlds-largest-waterfall-hidden-underwater-and-unlike-any-other-on-land" },
    ],
  },
  {
    id: "point-nemo",
    theme: "ocean",
    truth: "established",
    hook: "There is a spot in the Pacific where retired spacecraft go to rest.",
    body: "Point Nemo is the place in the ocean farthest from any land. The nearest shore, a cluster of tiny islands inhabited only by birds, is about 2,700 kilometres away. Because almost nobody goes there, space agencies have steered close to 300 old spacecraft into the water nearby since the 1970s.",
    deeper: [
      { title: "The ocean's pole of inaccessibility", body: "It lies south of Easter Island and north of Antarctica. The sea there is over 4,000 metres deep." },
      { title: "The next arrival", body: "The International Space Station, about 109 metres long and over 400 tonnes, is due to be brought down into this area around 2031." },
      { title: "Why here", body: "Large spacecraft do not always burn up completely on the way down. Aiming for the emptiest stretch of ocean keeps any surviving pieces far from people." },
    ],
    learn: [
      { step: "The widest safe space", body: "Stijn Lemmens of the European Space Agency told Live Science that the open ocean gives the widest possible area to bring spacecraft down safely.", branches: ["Space junk in orbit"] },
      { step: "Not the only graveyard", body: "Live Science notes that there are also re-entry zones in the Indian Ocean and the South Atlantic." },
    ],
    quiz: [
      { q: "About how far is Point Nemo from the nearest land?", options: ["27 km", "270 km", "2,700 km"], answer: 2, why: "The nearest islands are roughly 2,700 kilometres away." },
      { q: "Which spacecraft is planned to end its life near Point Nemo?", options: ["The Hubble Space Telescope", "The International Space Station", "Voyager 1"], answer: 1, why: "The ISS is due to be deorbited into the area around 2031." },
    ],
    sources: [
      { label: "What is Point Nemo? Live Science", url: "https://www.livescience.com/planet-earth/rivers-oceans/what-is-point-nemo-the-remote-watery-satellite-graveyard-where-the-iss-will-go-to-die" },
    ],
  },
  {
    id: "dark-oxygen",
    theme: "ocean",
    truth: "debated",
    hook: "Oxygen may be made on the pitch-dark seafloor, with no sunlight and no plants.",
    body: "In 2024, a team led by Andrew Sweetman reported that oxygen was rising, not falling, inside sealed chambers on the Pacific seabed, about 4,000 metres down. They suggested that metal-rich lumps called nodules act a little like batteries and split seawater. Other scientists think the oxygen may have come from the equipment itself, so the question is still open.",
    deeper: [
      { title: "The evidence", body: "The study, in Nature Geoscience, found oxygen climbing to up to three times the starting level within two days. The team measured voltages of up to about 0.95 volts on nodule surfaces." },
      { title: "The doubts", body: "Splitting seawater usually needs about 1.5 volts, more than a single nodule showed. Some researchers suspect a 'bottle effect' from the landers, since oxygen production stopped after two days in most runs." },
      { title: "Why it matters", body: "The nodules sit in the Clarion-Clipperton Zone, an area mining companies want to dig. The Metals Company, which helped fund the research, disputes the findings." },
    ],
    learn: [
      { step: "How we thought oxygen was made", body: "Almost all the oxygen on Earth comes from photosynthesis, which needs light. Dark oxygen would be a rare exception.", branches: ["Life in the deep sea"] },
      { step: "What would settle it", body: "Repeating the measurements with different equipment, and showing that groups of nodules really can reach the needed voltage." },
    ],
    quiz: [
      { q: "What did the team think was splitting seawater?", options: ["Deep-sea bacteria", "Metal-rich nodules acting like batteries", "Volcanic heat"], answer: 1, why: "Their leading idea was electrolysis driven by voltages on the nodules." },
      { q: "Why are some scientists unconvinced?", options: ["The voltages seemed too low and the gear might add oxygen", "No oxygen was found at all", "The study was never published"], answer: 0, why: "Single nodules showed under the usual 1.5 volts, and a bottle effect from the landers has not been ruled out." },
    ],
    sources: [
      { label: "Metallic nodules create oxygen in the ocean's abyss, Eos", url: "https://eos.org/articles/metallic-nodules-create-oxygen-in-the-oceans-abyss" },
      { label: "Dark oxygen discovered on the deep seafloor, Scientific American", url: "https://www.scientificamerican.com/article/dark-oxygen-discovered-coming-from-mineral-deposits-on-deep-seafloor/" },
      { label: "Dark oxygen and deep sea mining, IEEE Spectrum", url: "https://spectrum.ieee.org/dark-oxygen-deep-sea-mining" },
    ],
  },
  {
    id: "baltic-sea-anomaly",
    theme: "ocean",
    truth: "speculative",
    hook: "A round shape on the floor of the Baltic Sea set off talk of a sunken UFO.",
    body: "In June 2011, a Swedish diving team called Ocean X picked up a sonar image of a circular object about 60 metres across, more than 90 metres down in the Gulf of Bothnia. Fans have called it a crashed spacecraft, a relic of a lost city or a wartime device. Geologists say it is most likely rock shaped by glaciers, and no evidence so far shows it is anything else.",
    deeper: [
      { title: "One blurry picture", body: "The only original image is a low-resolution sonar scan from the first survey. The divers themselves called it blurry but interesting." },
      { title: "The natural explanations", body: "Scientists have suggested a rock outcrop moved by ice, such as a glacial mound or a pile of debris left by a retreating glacier." },
      { title: "A sceptic's view", body: "Charles Paull of the Monterey Bay Aquarium Research Institute called the whole affair much ado about nothing." },
    ],
    learn: [
      { step: "Why sonar fools us", body: "Sonar turns echoes into images, and low-resolution scans can make natural shapes look strikingly regular. Our brains are quick to see patterns.", branches: ["Why we see faces in clouds"] },
      { step: "What would settle it", body: "A full scientific survey with modern mapping and rock samples. That has not yet been published." },
    ],
    quiz: [
      { q: "Who found the Baltic Sea anomaly?", options: ["The Swedish navy", "A diving team called Ocean X", "A NASA satellite"], answer: 1, why: "Ocean X, led by Peter Lindberg and Dennis Åsberg, found it in 2011." },
      { q: "What do most geologists think it is?", options: ["A crashed craft", "Rock shaped by glaciers", "A sunken ship"], answer: 1, why: "They suggest a glacial rock formation." },
    ],
    sources: [
      { label: "The Baltic Sea anomaly: natural formation or alien artefact? Discovery UK", url: "https://www.discoveryuk.com/mysteries/the-baltic-sea-anomaly-natural-formation-or-alien-artefact/" },
    ],
  },
  {
    id: "friendly-floatees",
    theme: "ocean",
    truth: "established",
    hook: "Thousands of bath toys lost at sea in 1992 helped scientists track ocean currents.",
    body: "On 10 January 1992, a storm knocked containers off a ship in the North Pacific. One held 28,800 plastic bath toys: yellow ducks, red beavers, green frogs and blue turtles. Oceanographers Curtis Ebbesmeyer and James Ingraham used the places they washed up to test a model of surface currents.",
    deeper: [
      { title: "First landfall", body: "Ten of the toys were found near Sitka, Alaska, on 16 November 1992. About 400 had turned up on that coast by August 1993." },
      { title: "A predicted arrival", body: "The team's model correctly predicted that some would reach the shores of Washington state in 1996." },
      { title: "The long way round", body: "Some were expected to freeze into Arctic ice and drift across the top of the world. Toys were reported on the US east coast and in Britain and Ireland around 2007, about 15 years after the spill." },
    ],
    learn: [
      { step: "Accidental experiments", body: "Scientists cannot easily release thousands of floats across an ocean. Spilled cargo like toys and trainers gives them free data.", branches: ["How ocean currents circle the globe"] },
      { step: "Ocean gyres", body: "Many of the toys circled the North Pacific in a huge loop of currents called a gyre." },
    ],
    quiz: [
      { q: "How many toys were in the container?", options: ["2,880", "28,800", "288,000"], answer: 1, why: "The container held 28,800 Friendly Floatees." },
      { q: "Where did the first toys wash up?", options: ["Near Sitka, Alaska", "In Hawaii", "In Japan"], answer: 0, why: "Ten were found near Sitka in November 1992." },
    ],
    sources: [
      { label: "Friendly Floatees spill, Wikipedia", url: "https://en.wikipedia.org/wiki/Friendly_Floatees_spill" },
    ],
  },
  {
    id: "deep-sea-glow",
    theme: "ocean",
    truth: "established",
    hook: "About three in four animals in the open ocean can make their own light.",
    body: "Scientists at MBARI went through 17 years of underwater robot videos off California and logged more than 350,000 animals. About 76% of them could glow, from the surface down to 3,900 metres. In the open sea, making light is not rare. It is the norm.",
    deeper: [
      { title: "Who glows most", body: "Jellyfish and their relatives topped the list, with almost all of them able to light up. About half of the fishes and squid seen could glow too." },
      { title: "How the count was done", body: "Séverine Martini and Steven Haddock checked every animal against what is known about its group. Their 2017 paper gave a range of 69% to 78%, depending on how unclear cases were counted." },
    ],
    learn: [
      { step: "Why make light?", body: "Deep-sea animals use light to find food, attract mates, warn off attackers or hide their outline from hunters below.", branches: ["Milky seas"] },
      { step: "A world we rarely see", body: "Most of this light happens where sunlight never reaches, so few people have ever seen it." },
    ],
    quiz: [
      { q: "Roughly what share of observed animals could glow?", options: ["About 7%", "About 36%", "About 76%"], answer: 2, why: "The study found about 76% had bioluminescence capability." },
    ],
    sources: [
      { label: "Martini & Haddock 2017, Scientific Reports", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5379559/" },
      { label: "Most ocean animals make light, EurekAlert", url: "https://www.eurekalert.org/news-releases/492909" },
    ],
  },
  {
    id: "vampire-squid",
    theme: "ocean",
    truth: "established",
    hook: "The 'vampire squid from hell' is gentle, and it mostly eats falling flakes of dead matter.",
    body: "Its scientific name, Vampyroteuthis infernalis, means vampire squid of hell, but it is only about 30 centimetres long. It lives 600 to 900 metres down and feeds on marine snow, a slow drift of tiny bits of dead plankton and waste. It is not a true squid or an octopus, but sits in an order all its own.",
    deeper: [
      { title: "Fishing with threads", body: "MBARI researchers found it uses two long, thin filaments to collect marine snow, which makes up most of its diet." },
      { title: "A glowing escape", body: "When threatened, it can release a sticky cloud of glowing mucus to confuse attackers." },
      { title: "Huge eyes", body: "For its body size, it has some of the largest eyes in the animal kingdom." },
    ],
    learn: [
      { step: "A living fossil", body: "NOAA says its lineage goes back about 165 million years in the fossil record.", branches: ["Coelacanth"] },
      { step: "The cloak", body: "A velvety web joins its arms like a cape, which inspired the vampire name." },
    ],
    quiz: [
      { q: "What does the vampire squid mainly eat?", options: ["Blood", "Marine snow", "Whales"], answer: 1, why: "It gathers drifting bits of dead matter called marine snow." },
      { q: "Is it a true squid?", options: ["Yes", "No, it has its own order", "It is a jellyfish"], answer: 1, why: "It is neither a squid nor an octopus, and has its own order." },
    ],
    sources: [
      { label: "What is a vampire squid? NOAA", url: "https://oceanservice.noaa.gov/facts/vampire-squid-fish.html" },
    ],
  },
  {
    id: "black-sea-shipwreck",
    theme: "ocean",
    truth: "established",
    hook: "A Greek ship from about 400 BCE sits almost whole at the bottom of the Black Sea.",
    body: "In late 2017, a survey team found a Greek trading ship lying intact more than 2 kilometres down. The deep water of the Black Sea has almost no oxygen, which lets wood and other organic material last for thousands of years. That is why the ship, at least 2,400 years old, is the oldest intact shipwreck known.",
    deeper: [
      { title: "Seen before only in art", body: "Ships like this were known from Greek pottery, such as the Siren Vase in the British Museum, which shows a similar vessel." },
      { title: "How it was dated", body: "The team radiocarbon dated a small piece of the wood to around 400 BCE." },
      { title: "One of many", body: "The Black Sea Maritime Archaeology Project, led by Jon Adams of the University of Southampton, found 65 wrecks over more than 2,000 square kilometres." },
    ],
    learn: [
      { step: "A sea without oxygen", body: "The Black Sea's deep water is anoxic, meaning it holds almost no oxygen. Organic material like wood can last thousands of years there.", branches: ["Lost cities under the sea"] },
      { step: "Announced in 2018", body: "The find was made in the final phase of fieldwork in 2017 and announced on 23 October 2018." },
    ],
    quiz: [
      { q: "Why is the ship so well preserved?", options: ["It was frozen in ice", "The deep water has almost no oxygen", "It was buried in sand"], answer: 1, why: "Anoxic water keeps out the creatures and processes that break down wood." },
    ],
    sources: [
      { label: "Black Sea expedition discovers world's oldest intact shipwreck, University of Southampton", url: "https://www.southampton.ac.uk/news/2018/10/oldest-intact-shipwreck-found.page" },
      { label: "Oldest intact shipwreck found in Black Sea, NPR", url: "https://www.npr.org/2018/10/23/659808976/oldest-intact-shipwreck-known-to-mankind-found-in-depths-of-black-sea" },
    ],
  },
  {
    id: "prochlorococcus",
    theme: "ocean",
    truth: "established",
    hook: "One of the most common living things on Earth was only discovered in the 1980s.",
    body: "Prochlorococcus is a tiny ocean microbe, under a thousandth of a millimetre wide. A single millilitre of surface seawater can hold 100,000 or more of them. Scientists estimate it makes somewhere between 13% and 48% of the oxygen produced by photosynthesis worldwide.",
    deeper: [
      { title: "Found with lasers", body: "Penny Chisholm, Robert Olson and colleagues spotted it in 1986 in the Sargasso Sea, using flow cytometry, which counts cells as they pass through a laser beam." },
      { title: "Hard to count", body: "Estimates put the number alive at any time at around 3 octillion. That is a 3 followed by 27 zeros." },
      { title: "An award", body: "Chisholm received the Crafoord Prize in 2019 for the discovery." },
    ],
    learn: [
      { step: "Small but mighty", body: "With a close cousin, Synechococcus, it does about half of all the carbon fixing in the sea.", branches: ["How the ocean makes oxygen"] },
      { step: "Probably the most abundant", body: "It is thought to be the most abundant photosynthetic organism on the planet." },
    ],
    quiz: [
      { q: "When was Prochlorococcus discovered?", options: ["1886", "1946", "1986"], answer: 2, why: "It was found in 1986." },
      { q: "How many cells can a millilitre of seawater hold?", options: ["About 10", "About 1,000", "100,000 or more"], answer: 2, why: "Surface water can hold 100,000 cells or more per millilitre." },
    ],
    sources: [
      { label: "Prochlorococcus, Wikipedia", url: "https://en.wikipedia.org/wiki/Prochlorococcus" },
    ],
  },
  {
    id: "nightly-migration",
    theme: "ocean",
    truth: "established",
    hook: "Every night, the biggest migration on the planet happens in the ocean.",
    body: "As the sun sets, huge numbers of small animals rise from the deep to feed near the surface, then sink back before dawn. By day many sit between 800 and 1,000 metres down, and by night in the top 100 metres. In terms of total weight of life, it is the largest synchronised migration in the world.",
    deeper: [
      { title: "The false seafloor", body: "In 1942, US Navy sonar picked up a layer that looked like a seabed far above the real one. Scientists later realised it was a dense crowd of animals, now called the deep scattering layer." },
      { title: "Who is moving", body: "Lanternfish are a big part of it. Sonar surveys in 2007 suggested their total weight could be 5 to 10 billion tonnes." },
      { title: "An old observation", body: "Georges Cuvier described tiny water fleas doing a daily up-and-down migration back in 1817." },
    ],
    learn: [
      { step: "Why travel so far?", body: "The surface is rich in food but dangerous in daylight, when hunters can see. Darkness makes it safer to feed.", branches: ["Deep-sea glow"] },
      { step: "Carbon on the move", body: "Animals that eat at the surface and rest in the deep carry carbon down with them." },
    ],
    quiz: [
      { q: "What did WWII sonar mistake for the seafloor?", options: ["A sunken ship", "A layer of animals", "A whale"], answer: 1, why: "The deep scattering layer is made of dense groups of animals." },
      { q: "When do the animals rise to the surface?", options: ["At night", "At noon", "Only in winter"], answer: 0, why: "They rise after sunset and sink before dawn." },
    ],
    sources: [
      { label: "Diel vertical migration, Wikipedia", url: "https://en.wikipedia.org/wiki/Diel_vertical_migration" },
      { label: "Deep scattering layer, Wikipedia", url: "https://en.wikipedia.org/wiki/Deep_scattering_layer" },
      { label: "What is the deep scattering layer? NOAA Ocean Exploration", url: "https://oceanexplorer.noaa.gov/facts/dsl.html" },
    ],
  },
  {
    id: "eel-mystery",
    theme: "ocean",
    truth: "established",
    hook: "No one has ever seen a European eel breed in the wild.",
    body: "Eels live in rivers across Europe, then swim up to about 6,000 kilometres to the Sargasso Sea to breed. We believe this because the smallest eel larvae are found there. But nobody has ever found a European eel egg in the wild or watched the eels spawn.",
    deeper: [
      { title: "An ancient puzzle", body: "In the fourth century BCE, Aristotle thought eels arose on their own from 'the entrails of the earth', since nobody could find their sex organs." },
      { title: "Freud's eels", body: "In 1876, Sigmund Freud dissected at least 400 eels looking for their reproductive organs." },
      { title: "In trouble", body: "The European eel is listed as critically endangered, with numbers down more than 90% from historical levels." },
    ],
    learn: [
      { step: "Following them out", body: "Researchers have fixed trackers to adult eels to follow their trip. One American eel was tracked to within about 100 to 150 km of its spawning area.", branches: ["Monarch migration"] },
      { step: "Still a theory", body: "One eel researcher, Estibaliz Díaz, says Sargasso breeding is still a theory that has not been proven." },
    ],
    quiz: [
      { q: "Why do scientists think eels breed in the Sargasso Sea?", options: ["Eggs have been found there", "The smallest larvae are found there", "Divers filmed it"], answer: 1, why: "The smallest larvae turn up there, but no eggs or spawning have been seen." },
      { q: "Who dissected hundreds of eels in 1876?", options: ["Charles Darwin", "Sigmund Freud", "Isaac Newton"], answer: 1, why: "A young Freud dissected at least 400 eels." },
    ],
    sources: [
      { label: "The utterly engrossing search for the origin of eels, Smithsonian", url: "https://www.smithsonianmag.com/science-nature/the-utterly-engrossing-search-for-the-origin-of-eels-180980777/" },
    ],
  },
  {
    id: "trieste-dive",
    theme: "ocean",
    truth: "established",
    hook: "In 1960, two men sank to the deepest point in the ocean, and a window cracked on the way down.",
    body: "In January 1960, Don Walsh and Jacques Piccard rode the bathyscaphe Trieste into the Challenger Deep, southwest of Guam. The descent took nearly five hours and reached about 35,800 feet, almost 11 kilometres. At around 32,400 feet they heard a bang, later traced to a cracked window, but they carried on.",
    deeper: [
      { title: "Why the window cracked", body: "The US Navy says the crack was caused by temperature change, not the crushing pressure." },
      { title: "A short stay", body: "They planned 30 minutes at the bottom, but stirred-up sediment blocked their view after about 20 minutes." },
      { title: "Those who followed", body: "Film director James Cameron made a solo dive in 2012. Victor Vescovo went slightly deeper in 2019." },
    ],
    learn: [
      { step: "A family design", body: "The Trieste was designed by Auguste Piccard, Jacques's father. Its crew sphere had walls five inches thick.", branches: ["Seafloor unmapped"] },
      { step: "Project Nekton", body: "The US Navy ran the dive as part of a programme called Project Nekton." },
    ],
    quiz: [
      { q: "Who made the first dive to the Challenger Deep?", options: ["James Cameron alone", "Don Walsh and Jacques Piccard", "Jacques Cousteau"], answer: 1, why: "Walsh and Piccard made the dive in the Trieste in 1960." },
      { q: "What caused the window to crack?", options: ["Pressure", "A fish", "Temperature change"], answer: 2, why: "The Navy traced it to temperature change." },
    ],
    sources: [
      { label: "Trieste and the first dive to the deepest part of the oceans, Naval History and Heritage Command", url: "https://history.navy.mil/about-us/leadership/director/directors-corner/h-grams/h-gram-041/h-041-6.html" },
    ],
  },
];
