// Sacred Science cards. Copy any card below to make a new one.
import type { Card } from '../types';

export const sacred: Card[] = [
  {
    id: 'cymatics',
    theme: 'sacred',
    truth: 'established',
    hook: 'Sound can draw geometry.',
    body: 'In 1787, Ernst Chladni scattered sand on a metal plate and drew a violin bow along its edge. The sand jumped into intricate geometric patterns. Higher notes make more complex shapes.',
    deeper: [
      { title: 'Why it happens', body: 'The plate vibrates everywhere except along still lines called nodes. The sand is shaken off the moving parts and gathers on the still ones.' },
      { title: 'A prize for the maths', body: 'Napoleon was so struck by a demonstration that the French Academy offered a prize to explain it. Mathematician Sophie Germain won it in 1816.' },
      { title: 'Cymatics', body: 'In the 1960s, Hans Jenny filmed vibrations in sand, liquids and pastes and named the study "cymatics".' },
    ],
    learn: [
      { step: 'Try it yourself', body: 'A speaker, a thin metal plate and a pinch of salt is enough to see the patterns at home.' },
      { step: 'Where it shows up', body: 'Instrument makers use the same patterns to tune the backs of violins and guitars.' },
    ],
    quiz: [
      { q: 'Where does the sand gather on a Chladni plate?', options: ['Where it vibrates most', 'Along the still lines', 'Randomly'], answer: 1, why: 'Sand collects on the nodes, where the plate does not move.' },
    ],
    sources: [{ label: 'Cymatics overview', url: 'https://en.wikipedia.org/wiki/Cymatics' }],
  },
  {
    id: 'sunflower-fibonacci',
    theme: 'sacred',
    truth: 'established',
    hook: 'Sunflowers count in Fibonacci numbers.',
    body: 'Count the spirals in a sunflower head and you usually get two neighbouring Fibonacci numbers, like 34 and 55. Each new seed grows at about 137.5 degrees from the last, the "golden angle", which packs in the most seeds.',
    deeper: [
      { title: 'The sequence', body: 'Each number is the sum of the two before: 1, 1, 2, 3, 5, 8, 13, 21, 34, 55. The ratio between them closes in on the golden ratio, about 1.618.' },
      { title: 'Where it holds up', body: 'Pinecones, pineapples and many plants show the same spiral counts.' },
      { title: 'Where it does not', body: 'Claims that the Parthenon or the Mona Lisa were built on the golden ratio rest on choosing convenient measurements.' },
    ],
    learn: [
      { step: 'Why plants do it', body: 'Growing each new seed at the golden angle means none line up, so no space is wasted.' },
      { step: 'Spotting it', body: 'Look for two sets of spirals turning in opposite directions. Count each set.' },
    ],
    quiz: [
      { q: 'Which pair is consecutive Fibonacci numbers?', options: ['34 and 55', '30 and 50', '36 and 64'], answer: 0, why: '21 + 34 = 55.' },
      { q: 'Was the Parthenon proven to be built on the golden ratio?', options: ['Yes', 'No'], answer: 1, why: 'The evidence for that claim is weak.' },
    ],
    sources: [{ label: 'Golden angle', url: 'https://en.wikipedia.org/wiki/Golden_angle' }],
  },
  {
    id: 'music-of-spheres',
    theme: 'sacred',
    truth: 'established',
    hook: 'The ancient Greeks heard mathematics in music.',
    body: 'Followers of Pythagoras noticed that pleasing musical intervals come from simple ratios. Halve a string and it sounds an octave higher, 2:1. Two thirds of it gives a fifth, 3:2. From this grew the idea that the whole cosmos is tuned.',
    deeper: [
      { title: 'Music of the spheres', body: 'They imagined the planets moving in harmony, making a music we cannot hear. The ratios are real. The cosmic music is a poetic idea.' },
      { title: 'Kepler took it seriously', body: 'In 1619, astronomer Johannes Kepler wrote melodies for each planet based on its speed. In the same book, he found a true law of planetary motion.' },
    ],
    learn: [
      { step: 'The core ratios', body: 'Octave 2:1, fifth 3:2, fourth 4:3. These still shape almost every musical scale on Earth.' },
      { step: 'Why it was sacred', body: 'For Pythagoreans, number was the hidden order behind everything, so music was a way of hearing that order.', branches: ['Who were the Pythagoreans?'] },
    ],
    quiz: [
      { q: 'What ratio gives an octave?', options: ['3:2', '2:1', '4:3'], answer: 1, why: 'Halving a string doubles its pitch.' },
    ],
    sources: [{ label: 'Musica universalis', url: 'https://en.wikipedia.org/wiki/Musica_universalis' }],
  },
  {
    id: 'newgrange',
    theme: 'sacred',
    truth: 'established',
    hook: 'A 5,000-year-old tomb in Ireland lights up on the shortest day.',
    body: 'Newgrange was built around 3200 BCE, before the Great Pyramid. At sunrise around the winter solstice, a beam of light enters through a gap above the door, travels 19 metres down the passage and lights the chamber floor for about 17 minutes.',
    deeper: [
      { title: 'The roof-box', body: 'The light does not come through the door but through a specially built opening above it, angled precisely for the solstice.' },
      { title: 'The carvings', body: 'Huge stones at the entrance are carved with spirals, including a famous triple spiral whose meaning is unknown.' },
    ],
    learn: [
      { step: 'Why the solstice', body: 'For farming people, the moment the days began to lengthen again marked the return of light and life.' },
      { step: 'You can witness it', body: 'Each year, a lottery picks a small number of people to stand inside on solstice mornings.' },
    ],
    quiz: [
      { q: 'Which is older?', options: ['Newgrange', 'The Great Pyramid'], answer: 0, why: 'Newgrange dates to around 3200 BCE, centuries before the Great Pyramid.' },
    ],
    sources: [{ label: 'Newgrange overview', url: 'https://en.wikipedia.org/wiki/Newgrange' }],
  },
  {
    id: 'schumann',
    theme: 'sacred',
    truth: 'established',
    hook: 'The Earth hums at about 7.83 hertz.',
    body: 'Lightning strikes around the planet set off electromagnetic waves that echo between the ground and the upper atmosphere. They settle into a steady resonance near 7.83 cycles per second. Physicist Winfried Otto Schumann predicted it in 1952.',
    deeper: [
      { title: 'Close to our brainwaves', body: 'The frequency sits near the brain\'s alpha range of calm rest. That overlap has inspired many ideas.' },
      { title: 'Where it gets speculative', body: 'Claims that the resonance shapes our mood or health, or that it is rising, are not supported by solid evidence.' },
    ],
    learn: [
      { step: 'A planet-sized instrument', body: 'The gap between the Earth and the ionosphere acts like a giant cavity, ringing at certain notes when lightning strikes.' },
    ],
    quiz: [
      { q: 'What powers the Schumann resonance?', options: ['The Moon', 'Lightning', 'Ocean tides'], answer: 1, why: 'Around 50 lightning strikes a second keep it ringing.' },
    ],
    sources: [{ label: 'Schumann resonances', url: 'https://en.wikipedia.org/wiki/Schumann_resonances' }],
  },
  {
    id: 'flower-of-life',
    theme: 'sacred',
    truth: 'debated',
    hook: 'How old is the Flower of Life at Abydos?',
    body: 'The overlapping-circle pattern on a granite pillar in the Osireion at Abydos, Egypt, is famous in sacred geometry. The temple dates to around 1290 BCE. Many researchers think the pattern was drawn centuries later, but its exact age is unknown.',
    deeper: [
      { title: 'Drawn, not carved', body: 'The circles appear to be drawn onto the stone rather than cut into it, which makes them very hard to date.' },
      { title: 'A pattern found everywhere', body: 'Versions appear on an Assyrian palace floor, in Roman mosaics, in Chinese temples and in Leonardo da Vinci\'s notebooks.' },
    ],
    learn: [
      { step: 'How it is built', body: 'Start with one circle. Place the next circles on its edge, each the same size. Keep going and the flower appears.' },
      { step: 'Why people find it sacred', body: 'Many see it as a map of creation, with simpler shapes like the "Seed of Life" hidden inside it.' },
    ],
    quiz: [
      { q: 'Why is the Abydos pattern hard to date?', options: ['It was drawn, not carved', 'It is underwater', 'It has been destroyed'], answer: 0, why: 'Surface drawings can be added at any time.' },
    ],
    sources: [{ label: 'Overlapping circles grid', url: 'https://en.wikipedia.org/wiki/Overlapping_circles_grid' }],
  },
  {
    id: 'water-memory',
    theme: 'sacred',
    truth: 'speculative',
    hook: 'Can water remember what was dissolved in it?',
    body: 'In 1988, French scientist Jacques Benveniste published a study in Nature suggesting water kept an effect after a substance was diluted away. Nature sent investigators, and under controlled conditions the result could not be repeated.',
    deeper: [
      { title: 'Why it mattered', body: 'If true, it would have supported homeopathy, which relies on extreme dilutions.' },
      { title: 'Where it stands', body: 'The idea lives on in popular culture, but repeated controlled tests have not supported it.' },
    ],
    learn: [
      { step: 'What makes water strange anyway', body: 'Water really is unusual: ice floats, and it holds heat remarkably well. Its real properties are surprising enough.' },
    ],
    quiz: [
      { q: 'What happened when Benveniste\'s results were tested?', options: ['They were confirmed', 'They could not be repeated', 'They were never tested'], answer: 1, why: 'Controlled tests did not reproduce the effect.' },
    ],
    sources: [{ label: 'Water memory', url: 'https://en.wikipedia.org/wiki/Water_memory' }],
  },
  {
    id: "pyramid-north",
    theme: "sacred",
    truth: "established",
    hook: "The Great Pyramid points to true north almost perfectly.",
    body: "The sides of the Great Pyramid of Giza line up with the compass directions to within about a fifteenth of a degree. It was built around 4,500 years ago, with no compass and no telescope.",
    deeper: [
      { title: "How they did it", body: "Ideas include tracking stars circling the pole, or using the shadow of a pole on the autumn equinox." },
      { title: "More precise than later work", body: "Its alignment is better than many buildings made thousands of years later." },
    ],
    learn: [
      { step: "Why north mattered", body: "For Egyptians, the northern stars that never set were linked with eternal life for the king." },
    ],
    quiz: [
      { q: "How closely is the Great Pyramid aligned to north?", options: ["Within 10 degrees", "Within 1 degree", "Within a fifteenth of a degree"], answer: 2, why: "Its error is only a few arcminutes." },
    ],
    sources: [{ label: "Great Pyramid of Giza", url: "https://en.wikipedia.org/wiki/Great_Pyramid_of_Giza" }],
  },
  {
    id: "chichen-itza-serpent",
    theme: "sacred",
    truth: "established",
    hook: "On the equinox, a shadow serpent slides down a Maya pyramid.",
    body: "At El Castillo in Chichén Itzá, Mexico, the late afternoon sun around the spring and autumn equinoxes casts a row of triangles down the staircase. They join a carved serpent head at the bottom, like a snake descending.",
    deeper: [
      { title: "A calendar in stone", body: "The four staircases have 91 steps each. With the top platform, that makes 365, one for each day." },
      { title: "Deliberate?", body: "Many think the effect was designed. Some scholars say it may be a happy accident of the angles." },
    ],
    learn: [
      { step: "Kukulkan", body: "The serpent is Kukulkan, a feathered serpent god linked with wind and renewal." },
    ],
    quiz: [
      { q: "How many steps does El Castillo have in total, with the top?", options: ["100", "365", "500"], answer: 1, why: "4 × 91 plus the platform makes 365." },
    ],
    sources: [{ label: "El Castillo, Chichén Itzá", url: "https://en.wikipedia.org/wiki/El_Castillo,_Chichen_Itza" }],
  },
  {
    id: "solfeggio",
    theme: "sacred",
    truth: "speculative",
    hook: "Is 528 Hz really the 'love frequency'?",
    body: "Solfeggio frequencies like 528 Hz are said to heal and repair DNA. They are often called ancient, but the set was popularised in the 1970s and 1990s, drawing on numerology. No good studies show they heal.",
    deeper: [
      { title: "The real history", body: "The original solfège syllables, ut-re-mi, come from an 11th-century hymn. They named notes, not set frequencies." },
      { title: "Why it still helps", body: "Calming sound can genuinely help people relax. That does not need special numbers." },
    ],
    learn: [
      { step: "How to read claims", body: "When a claim says 'ancient', it is worth asking where the oldest written source actually is." },
    ],
    quiz: [
      { q: "When were the modern Solfeggio frequencies popularised?", options: ["Ancient Egypt", "The Middle Ages", "The late 1900s"], answer: 2, why: "They spread from the 1970s onward." },
    ],
    sources: [{ label: "Solfège", url: "https://en.wikipedia.org/wiki/Solf%C3%A8ge" }],
  },
  {
    id: "chartres-labyrinth",
    theme: "sacred",
    truth: "established",
    hook: "There's an 800-year-old meditation path on a cathedral floor.",
    body: "Chartres Cathedral in France has a labyrinth set into its floor around 1200. Unlike a maze, it has one path with no dead ends. People walk it slowly as prayer or meditation, winding in towards the centre.",
    deeper: [
      { title: "A pilgrimage in miniature", body: "Some say walking it stood in for a journey to Jerusalem for those who could not travel." },
      { title: "A revival", body: "Labyrinths have returned in hospitals, parks and retreat centres as walking meditation." },
    ],
    learn: [
      { step: "Maze or labyrinth?", body: "A maze is a puzzle to solve. A labyrinth is a single path to follow." },
    ],
    quiz: [
      { q: "How many paths does a labyrinth have?", options: ["One", "Two", "Many with dead ends"], answer: 0, why: "A labyrinth has one winding path." },
    ],
    sources: [{ label: "Labyrinth", url: "https://en.wikipedia.org/wiki/Labyrinth" }],
  },
  {
    id: "sri-yantra",
    theme: "sacred",
    truth: "established",
    hook: "The Sri Yantra is so precise that drawing it perfectly is a maths puzzle.",
    body: "This Hindu sacred diagram has nine interlocking triangles around a central point. For their corners to meet exactly, the lines must be placed with great precision. Mathematicians have studied how to construct it.",
    deeper: [
      { title: "What it represents", body: "Four upward triangles and five downward ones are often read as masculine and feminine energies uniting." },
      { title: "A focus for meditation", body: "Practitioners gaze from the outer edges inward to the central dot, the bindu." },
    ],
    learn: [
      { step: "Yantras", body: "Yantras are geometric diagrams used in Hindu and Buddhist practice as tools for focus and devotion." },
    ],
    quiz: [
      { q: "How many interlocking triangles form the Sri Yantra?", options: ["Seven", "Nine", "Twelve"], answer: 1, why: "Nine triangles surround the central point." },
    ],
    sources: [{ label: "Sri Yantra", url: "https://en.wikipedia.org/wiki/Sri_Yantra" }],
  },
  {
    id: "stonehenge-acoustics",
    theme: "sacred",
    truth: "established",
    hook: "Stonehenge once worked like a sound chamber.",
    body: "In 2020, acoustic engineers built a one-twelfth scale model of Stonehenge as it stood around 2200 BCE. Inside, voices and music were amplified and echoed briefly, like in a small hall. Outside the circle, sound faded quickly.",
    deeper: [
      { title: "Private ceremonies?", body: "The effect would suit rituals meant for those inside the ring, not the crowd outside." },
      { title: "Intentional?", body: "Nobody knows if the builders planned the sound or whether it came with the design." },
    ],
    learn: [
      { step: "The model", body: "The team rebuilt all 157 stones using 3D printing and measured the sound in a special chamber." },
    ],
    quiz: [
      { q: "What did the model show about sound inside Stonehenge?", options: ["It was amplified", "It was silenced", "No change"], answer: 0, why: "Voices and music carried and echoed inside." },
    ],
    sources: [{ label: "Stonehenge", url: "https://en.wikipedia.org/wiki/Stonehenge" }],
  },
  {
    id: "ley-lines",
    theme: "sacred",
    truth: "speculative",
    hook: "Do ancient sites line up along energy lines?",
    body: "In 1921, Alfred Watkins noticed that old churches, standing stones and hilltops in England often fell in straight lines. He thought they were ancient paths. In the 1960s, others reimagined them as lines of earth energy. There is no measurable evidence for that energy.",
    deeper: [
      { title: "The chance problem", body: "With enough sites on a map, straight lines through several of them appear by chance alone." },
      { title: "Why they endure", body: "Ley lines give a way of feeling connected to the land and its ancient places." },
    ],
    learn: [
      { step: "Watkins' idea", body: "Watkins only claimed they were old trade and travel routes, not energy lines." },
    ],
    quiz: [
      { q: "What did Alfred Watkins think ley lines were?", options: ["Energy lines", "Old travel routes", "Alien landing strips"], answer: 1, why: "The energy idea came decades later." },
    ],
    sources: [{ label: "Ley line", url: "https://en.wikipedia.org/wiki/Ley_line" }],
  },
  {
    id: "pythagorean-comma",
    theme: "sacred",
    truth: "established",
    hook: "Perfect musical harmony doesn't quite add up, and every piano hides the gap.",
    body: "Stack twelve pure musical fifths and you should land back on the same note, seven octaves up. But you overshoot by a small amount called the Pythagorean comma, about a quarter of a semitone. Musicians have wrestled with this tiny gap for over two thousand years.",
    deeper: [
      { title: "The exact number", body: "The gap is the ratio 531441 to 524288, or about 23.46 cents. Euclid is the first known writer to record it." },
      { title: "How pianos cope", body: "Modern equal temperament shrinks every fifth by about 2 cents. No fifth is perfectly pure, but every key sounds equally in tune." },
    ],
    learn: [
      { step: "What a fifth is", body: "A pure fifth is two notes whose frequencies are in the ratio 3 to 2, like C up to G. It is one of the sweetest sounds in music.", branches: ["The music of the spheres"] },
      { step: "Known in China too", body: "Chinese scholars noticed the same problem. Around 50 BCE, Jing Fang extended the cycle of fifths to 53 notes to get closer to a perfect fit." },
    ],
    quiz: [
      { q: "About how big is the Pythagorean comma?", options: ["A full octave", "A quarter of a semitone", "Exactly one note"], answer: 1, why: "It is about 23.46 cents, roughly a quarter of a semitone." },
    ],
    sources: [{ label: "Pythagorean comma", url: "https://en.wikipedia.org/wiki/Pythagorean_comma" }],
  },
  {
    id: "parthenon-golden-ratio",
    theme: "sacred",
    truth: "debated",
    hook: "Is the Parthenon really built on the golden ratio?",
    body: "Many books say the Parthenon in Athens, built between 447 and 432 BCE, was designed around the golden ratio of about 1.618. The idea became popular through writers like Adolf Zeising in the 1800s. Measure it yourself, though, and the answer depends a lot on where you put the ruler.",
    deeper: [
      { title: "The sceptics", body: "In 1992, mathematician George Markowsky pointed out that common measurements give ratios like 2.25 or 1.72, not 1.618. Astrophysicist Mario Livio also found the golden ratio poorly supported by the actual dimensions." },
      { title: "The supporters", body: "Others reply that if you measure from different points, such as from the second step or from the tops of the columns, golden proportions appear." },
      { title: "Hard to settle", body: "Livio concluded it is difficult to say for sure. Part of the problem is that published measurements of the temple vary from source to source." },
    ],
    learn: [
      { step: "The golden ratio", body: "It is the number you get when a line is split so the whole relates to the long part as the long part relates to the short. It is about 1.618.", branches: ["Sunflowers and Fibonacci"] },
    ],
    quiz: [
      { q: "Who argued in 1992 that the Parthenon's golden ratio is a misconception?", options: ["George Markowsky", "Adolf Zeising", "Pericles"], answer: 0, why: "Markowsky's paper 'Misconceptions about the Golden Ratio' challenged the claim." },
    ],
    sources: [
      { label: "Mario Livio on the Parthenon (excerpt)", url: "https://www.goldennumber.net/wp-content/uploads/Mario_Livio-The_Golden_Ratio-The_Parthenon.pdf" },
      { label: "Markowsky's misconceptions reviewed, goldennumber.net", url: "https://www.goldennumber.net/golden-ratio-misconceptions-by-george-markowsky-reviewed/?amp" },
    ],
  },
  {
    id: "hypogeum-resonance",
    theme: "sacred",
    truth: "speculative",
    hook: "Did Stone Age builders tune an underground temple in Malta?",
    body: "The Ħal Saflieni Hypogeum is a Neolithic complex of chambers carved into rock in Malta. In its so-called Oracle Room, researchers have measured strong resonances at low pitches, which they suggest would have suited chanting. The idea that the builders planned it for sound, or that the tones change the mind, is still unproven.",
    deeper: [
      { title: "The numbers", body: "A 2015 study by Paolo Debertolis and colleagues reported a double resonance at about 70 Hz and 114 Hz. Earlier reports gave figures of 110 to 111 Hz." },
      { title: "The bigger claims", body: "Some say these tones affect brain activity in special ways. That idea rests on limited evidence and has not been firmly shown." },
      { title: "Planned or lucky?", body: "The chambers were clearly shaped by hand. Whether their sound was designed, or a happy side effect of carving rooms in rock, nobody can say." },
    ],
    learn: [
      { step: "A young field", body: "Archaeoacoustics studies how sound behaved in ancient places, from painted caves to stone circles.", branches: ["Stonehenge's sound"] },
    ],
    quiz: [
      { q: "What is the resonant chamber in the Hypogeum called?", options: ["The Oracle Room", "The Bell Room", "The Moon Room"], answer: 0, why: "It is known as the Oracle Room, or Oracle Chamber." },
      { q: "Is it proven that the builders designed the room for sound?", options: ["Yes", "No"], answer: 1, why: "The resonance is measured, but the builders' intent is unknown." },
    ],
    sources: [
      { label: "Archaeoacoustic analysis of the Ħal Saflieni Hypogeum, Debertolis et al.", url: "https://core.ac.uk/display/83021126" },
      { label: "Stone Age temple acoustics, The History Blog", url: "https://www.thehistoryblog.com/archives/4114" },
    ],
  },
  {
    id: "girih-quasicrystals",
    theme: "sacred",
    truth: "established",
    hook: "Islamic tile makers drew patterns in 1453 that Western maths only described in the 1970s.",
    body: "A shrine in Isfahan, Iran, built in 1453, is covered in a pattern that almost never repeats, yet is perfectly ordered. In 2007, physicists Peter Lu and Paul Steinhardt showed it is nearly identical to a Penrose tiling, a kind of pattern described by mathematician Roger Penrose in the 1970s. Such patterns were only found in real crystals in 1984.",
    deeper: [
      { title: "Five tiles", body: "The designs can be built from five shapes, called girih tiles, including a hexagon, a bow tie and a rhombus. Lu thinks craftsmen may have used them as templates, though no actual tile set has been found." },
      { title: "Almost perfect", body: "The pattern on the Darb-i Imam shrine has a few flaws. Lu said they could be fixed by flipping just a few tiles." },
      { title: "Did they know?", body: "It is unclear whether the artisans understood the deep maths or found it through craft and intuition. Either way, the method seems to date back to around the 1200s." },
    ],
    learn: [
      { step: "How it was noticed", body: "Lu was travelling in Uzbekistan when he saw ten-fold patterns on buildings. He then searched thousands of photos and found the Isfahan shrine.", branches: ["The Sri Yantra"] },
      { step: "Ordered but never repeating", body: "Normal wallpaper repeats if you slide it along. A quasicrystal pattern never repeats exactly, yet follows strict rules everywhere." },
    ],
    quiz: [
      { q: "In which city is the Darb-i Imam shrine?", options: ["Cairo", "Isfahan", "Granada"], answer: 1, why: "The shrine was built in Isfahan, Iran, in 1453." },
    ],
    sources: [
      { label: "Islamic quasicrystals predate Penrose tiles, Physics World", url: "https://physicsworld.com/a/islamic-quasicrystals-predate-penrose-tiles/" },
      { label: "Medieval mosaics foreshadow modern maths, Nature News", url: "https://www.nature.com/news/2007/070219/full/news070219-9.html" },
    ],
  },
  {
    id: "angkor-wat-numbers",
    theme: "sacred",
    truth: "debated",
    hook: "Do the distances at Angkor Wat spell out the ages of the Hindu cosmos?",
    body: "In 1976, a team of researchers measured Angkor Wat in the old Khmer unit called the hat, about 43.5 centimetres. They reported lengths of about 440, 867, 1,296 and 1,734 hat along its main approach. Some see in these an echo of the four Hindu ages of the world, which last 432,000, 864,000, 1,296,000 and 1,728,000 years.",
    deeper: [
      { title: "A year in stone", body: "The researchers also reported that the axes of the central tower add up to about 365.37 hat, close to the number of days in a year." },
      { title: "Lit by the equinox", body: "The team, Stencel, Gifford and Morón, published their study in the journal Science. They found the Sun lines up with the western entrance on the equinoxes and solstices." },
      { title: "The sceptic's view", body: "A building has many possible measurements, so some may match meaningful numbers by chance. The researchers admitted some of their figures were slightly off, perhaps from human error, erosion or sinking." },
    ],
    learn: [
      { step: "Who built it", body: "Angkor Wat was built in the 1100s for King Suryavarman II, who reigned from 1113 to 1150. It was dedicated to Vishnu.", branches: ["The shadow serpent at Chichen Itza"] },
      { step: "The four ages", body: "Hindu texts describe the Krita, Treta, Dvapara and Kali ages, each shorter than the last. Kali, the age we are said to live in, lasts 432,000 years." },
    ],
    quiz: [
      { q: "Roughly how long is a hat, the old Khmer unit of length?", options: ["4 centimetres", "43.5 centimetres", "4 metres"], answer: 1, why: "The researchers used a hat of about 0.435 metres." },
    ],
    sources: [
      { label: "Subhash Kak, The solar numbers in Angkor Wat (arXiv)", url: "https://arxiv.org/pdf/physics/9811040" },
    ],
  },
  {
    id: "nautilus-not-golden",
    theme: "sacred",
    truth: "established",
    hook: "The nautilus shell is the famous symbol of the golden ratio, but it does not follow it.",
    body: "The nautilus grows in a beautiful logarithmic spiral, and it is often shown as a perfect golden spiral. When scientists measured real shells, the spiral roughly tripled in size each full turn. A golden spiral would grow about 6.85 times.",
    deeper: [
      { title: "Measured, not assumed", body: "Retired mathematician Clement Falbo measured shells at the California Academy of Sciences in 1999. His ratios ranged from 1.24 to 1.43, averaging about 1.33, not 1.618." },
      { title: "Eighty shells", body: "Christopher Bartlett later measured 80 nautilus shells in the Smithsonian collection. The common chambered nautilus averaged about 1.31." },
      { title: "Still sacred geometry", body: "The shell is still a true logarithmic spiral, a shape that keeps its form as it grows. It is just not the golden one." },
    ],
    learn: [
      { step: "What a golden spiral is", body: "A golden spiral widens by the golden ratio, about 1.618, every quarter turn.", branches: ["Parthenon golden ratio", "Sunflower Fibonacci"] },
      { step: "Why the myth spreads", body: "The shell looks so harmonious that people assume it must hide the most famous ratio. Measuring is the only way to know." },
    ],
    quiz: [
      { q: "Roughly how much does a nautilus spiral grow per full turn?", options: ["About 3 times", "About 6.85 times", "About 10 times"], answer: 0, why: "Measurements show it roughly triples each turn." },
      { q: "What kind of spiral is the nautilus shell?", options: ["A golden spiral", "A logarithmic spiral, but not golden", "Not a spiral at all"], answer: 1, why: "It is logarithmic, with a growth rate different from the golden ratio." },
    ],
    sources: [
      { label: "Sea shell spirals, Science News", url: "https://www.sciencenews.org/article/sea-shell-spirals" },
      { label: "Myth or math? Is the nautilus shell's golden ratio real? Science Friday", url: "https://www.sciencefriday.com/educational-resources/nautilus-shell-golden-ratio/" },
      { label: "Bartlett, Nautilus spirals and the meta-golden ratio chi, Nexus Network Journal", url: "https://link.springer.com/10.1007/s00004-018-0419-3" },
    ],
  },
];
