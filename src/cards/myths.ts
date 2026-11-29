// Myths & Legends cards. Copy any card below to make a new one.
import type { Card } from '../types';

export const myths: Card[] = [
  {
    id: "flood-tablet",
    theme: "myths",
    truth: "established",
    hook: "A self-taught printer found a flood story older than Noah's on a clay tablet.",
    body: "In 1872, George Smith, a British Museum assistant who had left school young, was sorting tablets from an ancient library at Nineveh. On one he read of a man warned by the gods to build a great boat, save his family and the animals, and send out birds to find dry land. It was part of the Epic of Gilgamesh, and the parallels with Noah stunned Victorian London.",
    deeper: [
      { title: "The man in the boat", body: "His name is Utnapishtim. After the storm his boat comes to rest on Mount Nimush. He sends out a dove and a swallow, which come back, then a raven, which does not. That is how he knows the waters have gone down." },
      { title: "A famous reaction", body: "Accounts say that when Smith realised what he was reading, he leapt up and ran around the room in such excitement that he began taking off his clothes." },
      { title: "Where it came from", body: "The tablet was dug up at Nineveh, in today's Iraq, from the library of the Assyrian king Ashurbanipal, who reigned in the 600s BCE. It is in the British Museum as K.3375." },
    ],
    learn: [
      { step: "A self-made scholar", body: "Smith had almost no schooling. He worked as a printer's apprentice and taught himself to read cuneiform in his spare time at the museum.", branches: ["How cuneiform was deciphered"] },
      { step: "Back to Nineveh", body: "A London newspaper paid for him to travel to Mesopotamia to find more pieces of the story. He died there on a later trip in 1876, aged just 36." },
    ],
    quiz: [
      { q: "Which bird did NOT return to Utnapishtim's boat?", options: ["The dove", "The swallow", "The raven"], answer: 2, why: "The raven found land and stayed away, a sign the flood was over." },
      { q: "When did George Smith announce the flood story?", options: ["1772", "1872", "1972"], answer: 1, why: "He read his translation to the Society of Biblical Archaeology in December 1872." },
    ],
    sources: [
      { label: "The Flood Tablet (British Museum, Google Arts & Culture)", url: "https://artsandculture.google.com/asset/the-flood-tablet-relating-part-of-the-epic-of-gilgamesh/wQGL1dmyVmXRYA" },
      { label: "George Smith, Linda Hall Library", url: "https://www.lindahall.org/about/news/scientist-of-the-day/george-smith/" },
    ],
  },
  {
    id: "troy-real",
    theme: "myths",
    truth: "debated",
    hook: "Was there a real Trojan War?",
    body: "For centuries, Troy was thought to be pure legend. In the 1870s, Heinrich Schliemann dug into a mound called Hisarlik in Turkey and found a city, layer upon layer. Whether a war like Homer's ever happened there is still an open question.",
    deeper: [
      { title: "The case for", body: "Hittite records mention a place called Wilusa, which many scholars link to Ilios, Homer's other name for Troy. A treaty from about 1280 BCE names its ruler as Alaksandu, which sounds a lot like Alexander, another name for Paris." },
      { title: "The case against", body: "Some historians, like Finley, argued none of the Iliad's events are historical. Others say the evidence is too thin to decide, and that the question may never be answerable." },
      { title: "Schliemann's mistake", body: "The layer Schliemann thought was Homer's Troy turned out to be about a thousand years too old." },
    ],
    learn: [
      { step: "Cities on cities", body: "Hisarlik holds many settlements stacked on top of each other, built over thousands of years. Archaeologists still argue about which layer matches the story." },
    ],
    quiz: [
      { q: "What is the name of the mound in Turkey identified as Troy?", options: ["Hisarlik", "Mycenae", "Knossos"], answer: 0, why: "Hisarlik, in northwest Turkey, is the site Schliemann excavated." },
    ],
    sources: [{ label: "Historicity of the Iliad", url: "https://en.wikipedia.org/wiki/Historicity_of_the_Iliad" }],
  },
  {
    id: "crater-lake-legend",
    theme: "myths",
    truth: "debated",
    hook: "A Native American story may remember a volcano that exploded 7,700 years ago.",
    body: "About 7,700 years ago, Mount Mazama in Oregon erupted so violently that it collapsed, leaving the bowl that now holds Crater Lake. The Klamath people tell of a battle between Llao, spirit of the underworld, and Skell, spirit of the sky, that destroyed the mountain. Many see the story as a memory of the real eruption, though that link is hard to prove.",
    deeper: [
      { title: "The legend", body: "In the story, Skell defeats Llao and seals his underworld with the top of the mountain, then fills the pit with water. Llao's head is said to be Wizard Island, which rises from the lake today." },
      { title: "The real blast", body: "The climactic eruption lasted only a few days and was more than forty times as powerful as Mount St. Helens in 1980." },
      { title: "Why it's debated", body: "A story about fire and a fallen mountain fits the geology well. But oral traditions change over time, so it is hard to be sure how much of the tale goes back to people who saw it." },
    ],
    learn: [
      { step: "Deepest lake in the US", body: "Crater Lake is 1,943 feet deep, the deepest freshwater lake in the United States." },
      { step: "Geomythology", body: "This is a field that asks whether myths preserve memories of real natural events, like eruptions, floods and earthquakes.", branches: ["Other myths that may record real events"] },
    ],
    quiz: [
      { q: "In the Klamath story, who is Llao?", options: ["The sky spirit", "The underworld spirit", "A great chief"], answer: 1, why: "Llao rules the underworld and fights Skell, the sky spirit." },
    ],
    sources: [
      { label: "Llao", url: "https://en.wikipedia.org/wiki/Llao" },
      { label: "Mount Mazama, Oregon Encyclopedia", url: "https://oregonencyclopedia.org/articles/mt_mazama/" },
    ],
  },
  {
    id: "kraken-squid",
    theme: "myths",
    truth: "established",
    hook: "The kraken was real. We just call it the giant squid.",
    body: "Sailors' tales of a huge many-armed sea monster go back at least to a Norwegian account from 1180. In 1853, a giant squid washed up on a Danish beach, and a scientist named it Architeuthis. The largest recorded reached about 18 metres, counting its two long tentacles.",
    deeper: [
      { title: "A scientist believed it", body: "Carl Linnaeus included the kraken among real animals in the first edition of his great catalogue of nature in 1735." },
      { title: "Finally on film", body: "In 2005, Japanese researchers T. Kubodera and K. Mori released the first footage of a live giant squid in the wild, about 900 metres down in the North Pacific." },
    ],
    learn: [
      { step: "Built for the dark", body: "Giant squid live deep, down to around 1,100 metres and perhaps 2,000. That is why so few people have ever seen one alive." },
      { step: "Still a puzzle", body: "Scientists still debate whether there is one species of giant squid or as many as 20." },
    ],
    quiz: [
      { q: "About how long was the largest giant squid on record?", options: ["5 metres", "18 metres", "40 metres"], answer: 1, why: "About 18 metres, including its very long tentacles. Most are much smaller." },
    ],
    sources: [{ label: "The real-life origins of the legendary Kraken, The Conversation", url: "https://theconversation.com/the-real-life-origins-of-the-legendary-kraken-52058" }],
  },
  {
    id: "cyclops-skulls",
    theme: "myths",
    truth: "speculative",
    hook: "Did elephant skulls give the Greeks the idea of the Cyclops?",
    body: "Dwarf elephants once lived on Mediterranean islands like Sicily, Malta, Crete and Cyprus. Their skulls have one big hole in the middle, which is really the opening for the trunk, and it looks a lot like a single eye socket. In 1914, palaeontologist Othenio Abel suggested this might be where the one-eyed giants came from.",
    deeper: [
      { title: "Why it's appealing", body: "Sicily is where the Cyclops Polyphemus lives in Homer's Odyssey. And ancient Greeks did collect and puzzle over giant bones they found." },
      { title: "Why it's unproven", body: "Historian Adrienne Mayor, who has studied fossils in myth, says we cannot know which came first, the bones or the stories. One-eyed giants also appear in folklore far from these islands." },
    ],
    learn: [
      { step: "Tiny elephants", body: "Island elephants shrank over many generations. Some stood only about three feet tall at the shoulder." },
      { step: "Before Alexander", body: "Most Greeks had never seen a living elephant before the time of Alexander the Great, so a skull would have been a mystery.", branches: ["Other myths linked to fossils"] },
    ],
    quiz: [
      { q: "What is the 'eye' in a dwarf elephant skull really?", options: ["An eye socket", "The opening for the trunk", "A wound"], answer: 1, why: "It is the nasal opening where the trunk attached. The real eye sockets are small and on the sides." },
    ],
    sources: [
      { label: "How misread fossil skulls influenced the Cyclops myth, The Collector", url: "https://www.thecollector.com/cyclops-fossil-greek-myth/" },
      { label: "Did fossils inspire the Cyclops? Discover Magazine", url: "https://www.discovermagazine.com/the-sciences/one-eyed-looking-mammoth-fossils-may-have-inspired-origins-of-the-cyclops" },
    ],
  },
  {
    id: "lost-pleiad",
    theme: "myths",
    truth: "speculative",
    hook: "Could the story of the Seven Sisters be 100,000 years old?",
    body: "Look at the Pleiades star cluster and you will probably count six stars. Yet cultures across the world, from ancient Greece to Aboriginal Australia, call them seven sisters and tell of one who is missing. Astronomers Ray and Barnaby Norris have suggested a reason: long ago, a seventh star may really have been visible.",
    deeper: [
      { title: "The idea", body: "Two stars in the cluster, Pleione and Atlas, now sit so close they look like one. The Norrises calculate that about 100,000 years ago they were far enough apart for sharp eyes to see both." },
      { title: "Why it's speculative", body: "If true, the story would be older than humans leaving Africa. The authors frame it as a possibility, not a proof, and similar stories could also have arisen separately." },
    ],
    learn: [
      { step: "The missing sister", body: "In the Greek myth, one daughter of Atlas hides after falling in love with a mortal. In Aboriginal versions, a sister has died, is hiding, is too young, or was taken away." },
    ],
    quiz: [
      { q: "How many Pleiades stars do most people see with the naked eye?", options: ["Four", "Six", "Twelve"], answer: 1, why: "Most people see about six, even though the stories speak of seven sisters." },
    ],
    sources: [{ label: "The world's oldest story? The Conversation", url: "https://www.theconversation.com/the-worlds-oldest-story-astronomers-say-global-myths-about-seven-sisters-stars-may-reach-back-100-000-years-151568" }],
  },
  {
    id: "narwhal-unicorn",
    theme: "myths",
    truth: "established",
    hook: "For centuries, Europe's 'unicorn horns' were whale teeth.",
    body: "The spiral horns sold as unicorn horn in Europe came from the narwhal, a small Arctic whale. The 'horn' is really a tooth that grows out through its upper lip, twisting as it goes, up to about 2.5 metres long. People believed it could detect poison, and royalty paid fortunes for one.",
    deeper: [
      { title: "A gift for a queen", body: "The explorer Sir Humphrey Gilbert gave Elizabeth I a jewelled narwhal tusk said to be worth £10,000, enough at the time to buy a small castle." },
      { title: "The 'sea unicorn'", body: "An account of Martin Frobisher's Arctic voyage in 1577 describes a 'sea unicorne', and his men took its horn home." },
    ],
    learn: [
      { step: "What the tusk is for", body: "Nobody is sure. The tusk has about ten million nerve endings, so it may sense the water around it. It may also help males impress mates." },
      { step: "Usually on the left", body: "In males, it is normally the left tooth that grows into the long tusk." },
    ],
    quiz: [
      { q: "What is a narwhal's tusk?", options: ["A horn made of keratin", "A tooth", "A bone in the skull"], answer: 1, why: "It is an elongated tooth that grows out through the upper lip." },
    ],
    sources: [
      { label: "Consider the narwhal, London Review of Books", url: "https://www.lrb.co.uk/v41/n01/katherine-rundell/consider-the-narwhal" },
      { label: "Narwhal, 1911 Encyclopaedia Britannica", url: "https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Narwhal" },
    ],
  },
  {
    id: "weekday-gods",
    theme: "myths",
    truth: "established",
    hook: "You say the names of Norse gods every week.",
    body: "Tuesday is Tiw's day, Wednesday is Woden's day, Thursday is Thor's day and Friday is Frigg's day. These names come from Old English. Germanic peoples took the Roman week, named after the planets and their gods, and swapped in their own gods.",
    deeper: [
      { title: "The swap", body: "Mars became Tiw, Mercury became Woden (Odin), Jupiter became Thor and Venus became Frigg." },
      { title: "The one they kept", body: "Saturday was never swapped. It is still Saturn's day, straight from the Roman name." },
    ],
    learn: [
      { step: "Seven planets, seven days", body: "The Roman week named its days after the seven wandering lights of the sky: Sun, Moon, Mars, Mercury, Jupiter, Venus and Saturn." },
      { step: "Very old roots", body: "Most historians trace the seven-day week back to the Babylonians, about 4,000 years ago. Constantine made it official in Rome in 321 CE.", branches: ["Why seven days?"] },
    ],
    quiz: [
      { q: "Which day is named after the god Woden, or Odin?", options: ["Tuesday", "Wednesday", "Thursday"], answer: 1, why: "Wednesday comes from the Old English Wōdnesdæg, Woden's day." },
      { q: "Which English weekday keeps a Roman god's name?", options: ["Friday", "Saturday", "Thursday"], answer: 1, why: "Saturday is Saturn's day. The others were swapped for Germanic gods." },
    ],
    sources: [{ label: "Names of the days of the week", url: "https://en.wikipedia.org/wiki/Names_of_the_days_of_the_week" }],
  },
  {
    id: "griffin-fossils",
    theme: "myths",
    truth: "debated",
    hook: "Did dinosaur bones in the Gobi give us the griffin?",
    body: "Greek writers told of griffins guarding gold in the lands of the Scythians. In 2000, folklorist Adrienne Mayor suggested that gold seekers in Central Asia had found Protoceratops skeletons, beaked dinosaurs with four legs, and taken them for the real thing. In 2024, two palaeontologists argued that the idea does not hold up.",
    deeper: [
      { title: "The case for", body: "Mayor pointed to the beak, the four legs and the bony frill, which could pass for ears. Long shoulder blades might have suggested wings. She first raised the idea in 1989 and set it out in her book The First Fossil Hunters." },
      { title: "The case against", body: "Mark Witton and Richard Hing of the University of Portsmouth note that Protoceratops fossils lie hundreds of kilometres from ancient gold sites, and no ancient text clearly describes such bones. They see the griffin as a blend of big cats and birds of prey." },
      { title: "Griffin relics", body: "Medieval churches kept 'griffin claws' and 'griffin eggs'. These usually turned out to be the horns of other animals and ostrich eggs." },
    ],
    learn: [
      { step: "Gold and guardians", body: "Around 200 CE the writer Aelian described griffins guarding gold. The Scythians, horse-riding peoples of the steppe, were often linked with these tales.", branches: ["Who were the Scythians?"] },
      { step: "Meet Protoceratops", body: "It was a plant-eating dinosaur about 2 metres long that lived in what is now Mongolia and northern China, roughly 75 to 71 million years ago." },
    ],
    quiz: [
      { q: "Which dinosaur did Adrienne Mayor link to the griffin?", options: ["Triceratops", "Protoceratops", "Velociraptor"], answer: 1, why: "She argued that Protoceratops skeletons in the Gobi looked like beaked, four-legged guardians." },
      { q: "What did medieval 'griffin eggs' usually turn out to be?", options: ["Ostrich eggs", "Dinosaur eggs", "Carved stones"], answer: 0, why: "Church treasures sold as griffin eggs were usually ostrich eggs." },
    ],
    sources: [
      { label: "Griffin Bones, American Museum of Natural History", url: "https://amnh.org/exhibitions/mythic-creatures/land/griffin-bones" },
      { label: "Did a dinosaur fossil inspire the griffin myth? Medievalists.net", url: "https://www.medievalists.net/2024/06/dinosaur-fossil-griffin-myth/" },
    ],
  },
  {
    id: "pied-piper-1284",
    theme: "myths",
    truth: "debated",
    hook: "The Pied Piper may remember a real day in 1284 when 130 children left Hamelin.",
    body: "A note in a 14th-century chronicle says a piper led 130 children out of the German town of Hamelin in 1284, and they were never seen again. A church window from around 1300 seems to have shown the scene. Historians still argue about what really happened.",
    deeper: [
      { title: "Where are the rats?", body: "The earliest accounts have no rats at all. They were added to the story in a version from around 1559." },
      { title: "Young settlers?", body: "Linguist Jürgen Udolph argued that the 'children' were young people who moved east to settle new lands. Surnames from Hamelin turn up later in eastern regions such as the Uckermark and Prignitz." },
      { title: "Other ideas", body: "Others suggest plague, a drowning or landslide, an outbreak of dancing mania, or a pilgrimage or crusade. None has been proven." },
    ],
    learn: [
      { step: "A town that remembered", body: "A Hamelin town record dated 1384 says it has been 100 years since the children left." },
      { step: "The lost window", body: "Visitors described the stained-glass window for centuries before it was destroyed in 1660.", branches: ["The dancing plagues of medieval Europe"] },
    ],
    quiz: [
      { q: "How many children does the old note say left Hamelin?", options: ["13", "130", "1,300"], answer: 1, why: "The chronicle note, and later inscriptions in the town, give 130 children." },
      { q: "When were the rats added to the story?", options: ["Around 1300", "Around 1559", "In the 1800s"], answer: 1, why: "Rats first appear in a version from around 1559. Earlier accounts do not mention them." },
    ],
    sources: [
      { label: "Pied Piper of Hamelin", url: "https://en.wikipedia.org/wiki/Pied_Piper_of_Hamelin" },
    ],
  },
  {
    id: "columbus-mermaids",
    theme: "myths",
    truth: "established",
    hook: "Columbus wrote that he saw three mermaids, and that they were a letdown.",
    body: "On his first voyage to the Americas, in January 1493, Christopher Columbus noted three mermaids rising out of the sea. They were, he wrote, not half as beautiful as they are painted. He had almost certainly seen manatees.",
    deeper: [
      { title: "Why the mix-up?", body: "Writer Washington Irving thought Columbus was eager to give everything in the New World a wonderful character, so he linked the animals to the sirens of old tales." },
      { title: "The usual suspects", body: "Manatees, dugongs and the now-extinct Steller's sea cow are all thought to lie behind many sailors' mermaid stories." },
    ],
    learn: [
      { step: "Read the log", body: "The sighting appears in the entry for 9 January 1493 in the journal of his first voyage.", branches: ["Mermaids in sailors' tales"] },
    ],
    quiz: [
      { q: "What did Columbus most likely see?", options: ["Seals", "Manatees", "Dolphins"], answer: 1, why: "Historians agree his 'mermaids' were almost certainly manatees." },
      { q: "How did Columbus describe the mermaids?", options: ["Singing sweetly", "Less beautiful than in paintings", "Covered in scales"], answer: 1, why: "He wrote that they were not half as beautiful as they are painted." },
    ],
    sources: [
      { label: "Columbus mistakes manatees for mermaids, HISTORY", url: "https://history.com/this-day-in-history/columbus-mistakes-manatees-for-mermaids" },
      { label: "Did Columbus really see mermaids? Europeana", url: "https://europeana.eu/en/blog/did-columbus-really-see-mermaids" },
    ],
  },
  {
    id: "golem-prague",
    theme: "myths",
    truth: "established",
    hook: "The rabbi said to have made the Golem of Prague never mentions it.",
    body: "Legend says Rabbi Judah Loew, who died in 1609, shaped a giant from clay to protect Prague's Jews. Yet nothing written by him or his contemporaries mentions a golem. Historians say the Prague version first appears in German-language stories by Jewish writers in the 1830s and 1840s.",
    deeper: [
      { title: "Truth and death", body: "In many versions the Hebrew word emet, meaning truth, brings the golem to life. Rub out the first letter and it reads met, meaning dead." },
      { title: "The book that fixed it", body: "In 1909, Yudl Rosenberg published a book presented as an eyewitness account by Loew's son-in-law. Scholars see it as a literary invention, but it did much to shape the legend we know." },
      { title: "Older golems", body: "The idea itself is far older. The Talmud describes Adam as a golem before he received a soul, and a 16th-century rabbi, Elijah of Chełm, was said to have made one." },
    ],
    learn: [
      { step: "The attic", body: "Prague tradition says the golem's remains lie in the attic of the Old New Synagogue. When the attic was renovated in 1883, no golem was found." },
      { step: "Told before it was written?", body: "Prague's Jewish Museum says the tale may have been told aloud long before it was printed. Historians generally see the Prague version as a 19th-century creation.", branches: ["Golems in Jewish folklore"] },
    ],
    quiz: [
      { q: "Rubbing out one letter turns 'emet' (truth) into which word?", options: ["Met, meaning dead", "Mem, meaning water", "Emeth, meaning life"], answer: 0, why: "Remove the first letter of emet and you get met, which means dead." },
      { q: "When did Rabbi Judah Loew die?", options: ["1509", "1609", "1709"], answer: 1, why: "He died in 1609, more than 200 years before the Prague golem story appears in print." },
    ],
    sources: [
      { label: "Golem", url: "https://en.wikipedia.org/wiki/Golem" },
      { label: "The Golem of Prague, Jewish Museum in Prague", url: "https://www.jewishmuseum.cz/novinka/the-golem-of-prague-the-legend-of-rabbi-loew-s-creation" },
    ],
  },
  {
    id: "new-england-vampires",
    theme: "myths",
    truth: "established",
    hook: "In 1892, a New England town dug up a young woman to stop a vampire.",
    body: "Mercy Brown died of consumption, the old name for tuberculosis, in Exeter, Rhode Island, in January 1892. When her brother was ill too, neighbours feared the dead were draining the living. Her body was exhumed and her heart was burned.",
    deeper: [
      { title: "Not a one-off", body: "Mercy's case was the last famous one in a wider panic. Across Rhode Island, Connecticut, Massachusetts and Vermont, families exhumed relatives during tuberculosis outbreaks in the late 1700s and 1800s." },
      { title: "JB 55", body: "In Griswold, Connecticut, a coffin lid marked 'JB 55' in tacks was found in 1990. DNA research later identified the man as John Barber, who died in 1843 aged 55." },
      { title: "A link to Dracula", body: "Some scholars think Bram Stoker read about Mercy in the newspapers, and that she helped inspire the character of Lucy in Dracula." },
    ],
    learn: [
      { step: "Why people feared it", body: "Tuberculosis often moved through a family one person after another. To grieving families, that pattern could look like the dead pulling the living after them.", branches: ["Folk beliefs about the dead"] },
    ],
    quiz: [
      { q: "What did the townspeople burn?", options: ["Her coffin", "Her heart", "Her house"], answer: 1, why: "Mercy's heart and liver were burned after the exhumation." },
      { q: "Which disease lay behind the panic?", options: ["Tuberculosis", "Smallpox", "Cholera"], answer: 0, why: "Tuberculosis, then called consumption, was sweeping through families in the region." },
    ],
    sources: [
      { label: "Mercy Brown vampire incident", url: "https://en.wikipedia.org/wiki/Mercy_Brown_vampire_incident" },
      { label: "New England vampire panic", url: "https://en.wikipedia.org/wiki/New_England_vampire_panic" },
    ],
  },
  {
    id: "el-dorado-raft",
    theme: "myths",
    truth: "established",
    hook: "El Dorado was not a city of gold. It was a man covered in it.",
    body: "El Dorado means 'the golden one'. Among the Muisca of Colombia, a new ruler was coated in gold dust, taken on a reed raft to the middle of Lake Guatavita and washed it off in the water, while people threw gold offerings into the lake. Tales of the ritual grew into a legend of a lost golden city.",
    deeper: [
      { title: "The golden raft", body: "In 1969, a farmer found a small gold raft in a cave near Pasca. It shows the ceremony, with eleven human figures, and is about 19.5 cm long. It is now in the Gold Museum in Bogotá." },
      { title: "Draining the lake", body: "In the late 1500s, a Bogotá merchant reportedly used about 8,000 workers to lower the lake by around 60 feet. Later attempts followed, but found little. The lake has been legally protected since 1965." },
      { title: "Not pure gold", body: "The raft is about 65% gold, 16% silver and 19% copper. Charcoal from its mould has been dated to between 1295 and 1410 CE." },
    ],
    learn: [
      { step: "The lake", body: "Lake Guatavita lies in Cundinamarca, in the Colombian Andes, and is up to 125 metres deep.", branches: ["Who were the Muisca?"] },
    ],
    quiz: [
      { q: "Where is the Muisca gold raft kept?", options: ["The Prado", "The Gold Museum in Bogotá", "The British Museum"], answer: 1, why: "The Bank of the Republic bought it, and it is shown at the Gold Museum in Bogotá." },
      { q: "Besides gold, what is the raft made of?", options: ["Silver and copper", "Tin and lead", "Nothing else"], answer: 0, why: "It is an alloy of gold with silver and copper." },
    ],
    sources: [
      { label: "Lake Guatavita", url: "https://en.wikipedia.org/wiki/Lake_Guatavita" },
      { label: "Muisca raft", url: "https://en.wikipedia.org/wiki/Muisca_raft" },
    ],
  },
  {
    id: "hanging-gardens-nineveh",
    theme: "myths",
    truth: "debated",
    hook: "The Hanging Gardens of Babylon may not have been in Babylon.",
    body: "No Babylonian text mentions the famous gardens, and no clear trace has been found at Babylon. Oxford scholar Stephanie Dalley argues they were built at Nineveh by the Assyrian king Sennacherib, and that later writers mixed up the two cities. Others think the gardens may be partly or wholly a story.",
    deeper: [
      { title: "Silent witnesses", body: "Herodotus, who wrote about Babylon at length, never mentions them. The earliest known mention comes from Berossus, a Babylonian priest writing around 290 BCE." },
      { title: "Water screws", body: "Dalley points to Sennacherib's own inscriptions, which describe making and using screws to raise water. That could have lifted water up the garden's terraces, centuries before Archimedes." },
      { title: "A picture in stone", body: "A carved wall panel from the palace of Sennacherib's grandson, Ashurbanipal, shows a lush garden at Nineveh. It is in the British Museum." },
    ],
    learn: [
      { step: "Three views", body: "Scholars tend to fall into three camps: the gardens were legend, they stood at Babylon and were lost, or they were Sennacherib's garden at Nineveh." },
      { step: "Read the case", body: "Dalley set out her argument in The Mystery of the Hanging Garden of Babylon, published in 2013.", branches: ["The Seven Wonders of the Ancient World"] },
    ],
    quiz: [
      { q: "Which city does Stephanie Dalley propose for the gardens?", options: ["Ur", "Nineveh", "Persepolis"], answer: 1, why: "She argues they were Sennacherib's gardens at Nineveh, in today's northern Iraq." },
      { q: "Which Greek historian never mentions the gardens?", options: ["Herodotus", "Strabo", "Diodorus"], answer: 0, why: "Herodotus described Babylon in detail but says nothing of the gardens." },
    ],
    sources: [
      { label: "Hanging Gardens of Babylon", url: "https://en.wikipedia.org/wiki/Hanging_Gardens" },
      { label: "Stephanie Dalley", url: "https://en.wikipedia.org/wiki/Stephanie_Dalley" },
    ],
  },
  {
    id: "beowulf-fire",
    theme: "myths",
    truth: "established",
    hook: "The only copy of Beowulf nearly burned in 1731.",
    body: "Everything we know of Beowulf, the great Old English tale of a hero and his monsters, comes from one manuscript, written around the year 1000. In 1731 a fire swept through the library that held it, and its pages were scorched at the edges. Some words that later crumbled away survive only in copies made in the 1780s.",
    deeper: [
      { title: "The book that holds it", body: "The manuscript is known as the Nowell Codex, after Laurence Nowell, whose name is on its first page. It also holds the poem Judith and three prose works." },
      { title: "Slow damage", body: "No serious repair was tried until the 1800s. By then the burnt margins had crumbled beyond saving." },
      { title: "Where it is now", body: "It sits in the British Library as Cotton MS Vitellius A XV, a shelf mark from the library of Sir Robert Cotton." },
    ],
    learn: [
      { step: "Thorkelin's copies", body: "The scholar Thorkelin had two transcripts made in 1786 and 1787, after the fire but before the edges crumbled further.", branches: ["What happens in Beowulf?"] },
    ],
    quiz: [
      { q: "When did the fire damage the Beowulf manuscript?", options: ["1666", "1731", "1940"], answer: 1, why: "A fire partly destroyed the Cotton library in 1731." },
      { q: "How many medieval copies of Beowulf survive?", options: ["One", "Three", "Dozens"], answer: 0, why: "The Nowell Codex holds the only copy." },
    ],
    sources: [
      { label: "Nowell Codex", url: "https://en.wikipedia.org/wiki/Nowell_Codex" },
    ],
  },
  {
    id: "king-arthur-real",
    theme: "myths",
    truth: "debated",
    hook: "Was King Arthur a real person?",
    body: "Arthur first appears clearly in a Welsh history written around 828, about 300 years after he is supposed to have lived. There he is a war leader who wins twelve battles, not yet a king. Some historians have argued for a real man behind the legend, but most specialists today doubt it.",
    deeper: [
      { title: "The case for", body: "Historians such as Leslie Alcock and John Morris argued in the 1970s that a real British war leader around 500 CE could lie behind the stories. A few scholars still make that case." },
      { title: "The case against", body: "The monk Gildas wrote about the Battle of Badon in the 500s, yet never names Arthur. In 1977 the historian David Dumville wrote that there is no historical evidence about Arthur, and many now agree." },
      { title: "The king is born", body: "Geoffrey of Monmouth's history of around 1136 was the first to call Arthur a king of the Britons. Much of that book is now seen as fiction." },
    ],
    learn: [
      { step: "A passing mention", body: "An old Welsh poem, Y Gododdin, praises a warrior but says he was no Arthur. It may be the earliest reference, but the poem is hard to date.", branches: ["Where Merlin came from"] },
      { step: "Badon and Camlann", body: "A later Welsh chronicle dates Arthur's victory at Badon to 516 and his death at Camlann to 537. Most scholars place Badon closer to 500." },
    ],
    quiz: [
      { q: "Which early writer describes the Battle of Badon but never names Arthur?", options: ["Gildas", "Geoffrey of Monmouth", "Thomas Malory"], answer: 0, why: "Gildas wrote in the 500s, close to the time, and his silence is a key point for sceptics." },
    ],
    sources: [
      { label: "Historicity of King Arthur, Wikipedia", url: "https://en.wikipedia.org/wiki/Historicity_of_King_Arthur" },
    ],
  },
  {
    id: "scythian-amazons",
    theme: "myths",
    truth: "established",
    hook: "The Amazons of Greek myth had real counterparts, buried with their weapons.",
    body: "Greek writers told of fierce warrior women from the lands north of the Black Sea. Archaeologists digging graves of the Scythians, nomads from those same lands, have found that about a third of the women were buried with weapons. DNA testing showed that many graves once assumed to be men's were women's.",
    deeper: [
      { title: "Three generations", body: "In 2019, archaeologists near the village of Devitsa in Russia's Voronezh region opened a tomb of four women from the 300s BCE. The youngest was about 12 or 13. The oldest, aged around 45 to 50, wore a gold headdress and was buried with an iron dagger." },
      { title: "Riding to war", body: "One woman in her twenties in that tomb was laid out as if riding a horse, with two spears beside her." },
    ],
    learn: [
      { step: "What Herodotus said", body: "Writing around 450 BCE, the Greek historian Herodotus described Scythian women who rode and fought on horseback.", branches: ["Other myths with real roots"] },
      { step: "The breast myth", body: "A famous story says Amazons removed one breast to shoot better. Historian Adrienne Mayor notes this came from a Greek writer's made-up explanation of the name, not from evidence." },
    ],
    quiz: [
      { q: "Roughly how many Scythian women's burials found so far include weapons?", options: ["One in a hundred", "About one in three", "Nearly all"], answer: 1, why: "About a third, according to historian Adrienne Mayor." },
    ],
    sources: [
      { label: "The fierce Amazons were more than just a myth, National Geographic", url: "https://www.nationalgeographic.com/history/world-history-magazine/article/fierce-amazons-more-than-myth-real" },
      { label: "Tomb containing three generations of Amazon warrior women, Smithsonian", url: "https://www.smithsonianmag.com/smart-news/tomb-containing-three-generations-amazon-warrior-women-unearthed-russia-180973877/" },
    ],
  },
  {
    id: "flying-dutchman-mirage",
    theme: "myths",
    truth: "debated",
    hook: "The Flying Dutchman, a ghost ship seen floating above the sea, may be a trick of the air.",
    body: "Sailors have long told of a phantom ship that hovers over the horizon and can never reach port. A rare mirage called a Fata Morgana can make real, distant ships look stretched, stacked and lifted into the sky. Many think it explains the legend, though no one can prove what any single sailor saw.",
    deeper: [
      { title: "How the mirage works", body: "It happens when a layer of warm air sits on top of colder air near the sea. Light bends as it passes through, and the layers act like a lens, painting distorted images above the horizon." },
      { title: "A land that wasn't there", body: "In 1906, Robert Peary claimed to see land north of Greenland and named it Crocker Land. In 1913, an expedition went looking and saw a huge island. On 27 April, its leader Donald MacMillan admitted it was a mirage." },
    ],
    learn: [
      { step: "Named for a sorceress", body: "Fata Morgana is Italian for Morgan le Fay, King Arthur's enchantress half-sister. The name was first used for mirages seen over the Strait of Messina, near Sicily.", branches: ["Was King Arthur a real person?"] },
      { step: "Where to see one", body: "They show up most often in polar regions, over cold water, but can happen almost anywhere with the right layers of air." },
    ],
    quiz: [
      { q: "What causes a Fata Morgana?", options: ["Warm air sitting over cold air", "Volcanic ash", "Reflections from ice on the Moon"], answer: 0, why: "A temperature inversion bends light and distorts distant objects." },
      { q: "Who is the mirage named after?", options: ["A Dutch captain", "Morgan le Fay", "A Greek sea goddess"], answer: 1, why: "Fata Morgana is the Italian name for Morgan le Fay." },
    ],
    sources: [
      { label: "Fata Morgana (mirage), Wikipedia", url: "https://en.wikipedia.org/wiki/Fata_Morgana_(mirage)" },
      { label: "Mirrors in the sky: the legend of the Flying Dutchman, Bureau of Meteorology", url: "https://media.bom.gov.au/social/blog/292/mirrors-in-the-sky-demystifying-the-legend-of-the-flying-dutchman/" },
    ],
  },
  {
    id: "saint-nicholas",
    theme: "myths",
    truth: "established",
    hook: "Santa Claus began as a bishop in what is now Turkey, about 1,700 years ago.",
    body: "Saint Nicholas was probably bishop of Myra, near modern Demre in Turkey, in the 4th century. Little is known for certain about his life, but legends say he secretly gave gold to three poor girls so they could marry. Dutch settlers brought his feast as Sinterklaas to New Amsterdam, and in America he slowly became Santa Claus.",
    deeper: [
      { title: "His bones moved to Italy", body: "In 1087, Italian sailors took his supposed remains from Myra to Bari, where they rest in the Basilica of San Nicola." },
      { title: "From wagon to sleigh", body: "In 1809, Washington Irving pictured him flying in a wagon. In 1823, Clement Clarke Moore's poem gave him a sleigh and eight tiny reindeer." },
      { title: "A move to the North Pole", body: "Cartoonist Thomas Nast drew many famous Santa images, and in 1879 he was the first to place him at the North Pole." },
    ],
    learn: [
      { step: "His feast day", body: "In the West, Saint Nicholas is honoured on 6 December. In the Dutch tradition, Sinterklaas arrived by boat on that day to leave gifts.", branches: ["Weekday gods"] },
      { step: "Patron of many", body: "He is a patron saint of children, sailors and merchants, and of Russia and Greece." },
    ],
    quiz: [
      { q: "Where was Saint Nicholas a bishop?", options: ["Myra, in modern Turkey", "Rome", "Lapland"], answer: 0, why: "He was probably bishop of Myra, near Demre." },
      { q: "Who first put Santa at the North Pole?", options: ["Clement Clarke Moore", "Thomas Nast", "Washington Irving"], answer: 1, why: "Nast suggested the North Pole in 1879." },
    ],
    sources: [
      { label: "St. Nicholas, Britannica", url: "https://www.britannica.com/biography/Saint-Nicholas" },
      { label: "Who was St. Nicholas? History.com", url: "https://www.history.com/news/who-was-st-nicholas" },
    ],
  },
];
