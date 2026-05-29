import { SpotlightEvent, Testimonial, FAQ, ClubStats } from './types';

// Let's create gorgeous gradient combos for professional book covers
export const COVER_GRADIENTS = [
  'from-slate-900 via-indigo-950 to-slate-950 text-indigo-200 border-indigo-500/20',
  'from-zinc-900 via-stone-900 to-stone-950 text-amber-200 border-amber-500/20',
  'from-neutral-900 via-rose-950 to-neutral-950 text-rose-200 border-rose-500/20',
  'from-slate-900 via-teal-950 to-slate-950 text-teal-200 border-teal-500/20',
  'from-stone-900 via-red-950 to-stone-950 text-red-200 border-red-500/20',
  'from-zinc-900 via-emerald-950 to-emerald-950 text-emerald-100 border-emerald-500/20',
  'from-neutral-900 via-violet-950 to-neutral-950 text-violet-200 border-violet-500/20',
  'from-slate-900 via-amber-950 to-neutral-950 text-amber-300 border-amber-500/20',
];

export const initialEvents: SpotlightEvent[] = [
  // --- UPCOMING EVENTS (4 Events) ---
  {
    id: 'up-1',
    title: 'The Last Horizon',
    authorName: 'Dr. Evelyn Sterling',
    authorBio: 'Dr. Evelyn Sterling is an astrophysicist and award-winning science fiction novelist. Her works bridge empirical physics with deeply human stories of exploration. She is a two-time Hugo award nominee.',
    authorSocials: { twitter: '@sterling_space', website: 'https://evelynsterling.com', instagram: '@evelyn_writes_stars' },
    bookCoverColor: 'from-slate-905 via-blue-950 to-slate-950 text-blue-200 border-blue-500/20',
    bookGenre: 'Hard Science Fiction / Philosophical',
    bookSummary: 'When humanity\'s final colony ship reaches the boundary of the observable universe, they detect a patterned signal broadcasting not from empty space, but from the fabric of gravity itself.',
    description: 'Join us for an exclusive 1-hour conversation with Hugo-nominee Dr. Evelyn Sterling. We will discuss the scientific models behind her universe-building, the existential weight of first-contact, and her journey from research scientist to literary icon.',
    dateTime: '2026-06-15T19:00:00Z',
    durationMinutes: 60,
    expectedAudience: '180 - 240 Registered Authors & Avid Readers',
    zoomLink: 'https://zoom.us/j/9384729184',
    googleMeetLink: 'https://meet.google.com/abc-defg-hij',
    status: 'upcoming',
    slug: 'the-last-horizon',
    seoTitle: 'Live Spotlight Session: The Last Horizon by Dr. Evelyn Sterling',
    seoDescription: 'Join Icon Book Club\'s digital author event with physicist Dr. Evelyn Sterling discussing hard science fiction, universe design, and writing craft.'
  },
  {
    id: 'up-2',
    title: 'Whispers Between Worlds',
    authorName: 'Marcus Vance',
    authorBio: 'Marcus Vance is an award-winning fantasy author known for his intricate magic systems and morally gray protagonists. Prior to writing full-time, he worked as a clinical psychologist.',
    authorSocials: { twitter: '@marcus_vance_pax', website: 'https://marcusvancebooks.com' },
    bookCoverColor: 'from-amber-900 via-stone-900 to-amber-950 text-amber-200 border-amber-600/25',
    bookGenre: 'Dark Fantasy / Psychological Thriller',
    bookSummary: 'A detective in a steam-powered metropolis discovers a substance that allows him to eavesdrop on conversations happening in alternate timelines, but each secret overheard compromises his own reality.',
    description: 'An interactive seminar focusing on character psychology in speculative fiction. Marcus Vance will dissect his unique magic systems, how his psychiatric training shapes his dark character arcs, and hold a live Q&A with the audience.',
    dateTime: '2026-06-22T18:00:00Z',
    durationMinutes: 75,
    expectedAudience: '150 - 200 Speculative Fiction Writers & Fans',
    zoomLink: 'https://zoom.us/j/9384729185',
    googleMeetLink: 'https://meet.google.com/abc-defg-hjk',
    status: 'upcoming',
    slug: 'whispers-between-worlds',
    seoTitle: 'Author Spotlight Event: Whispers Between Worlds by Marcus Vance',
    seoDescription: 'Interact live with Marcus Vance as he discloses the mental templates of world-building and character development in dark fantasy.'
  },
  {
    id: 'up-3',
    title: 'Echoes of Midnight',
    authorName: 'Sarah K. Larsson',
    authorBio: 'Sarah K. Larsson is a Swedish-American mystery novelist living in Maine. Her eerie, atmosphere-driven detective thrillers have topped Scandinavian bestseller lists for three consecutive books.',
    authorSocials: { instagram: '@sarah_larsson_noir', website: 'https://sarahlarsson.se' },
    bookCoverColor: 'from-zinc-900 via-rose-950 to-neutral-950 text-rose-200 border-rose-500/20',
    bookGenre: 'Nordic Noir / Atmospheric Mystery',
    bookSummary: 'A quiet coastal village is shook when a century-old frozen dial is found ticking in the hands of a freshly buried resident, signaling a historical conspiracy that the township went to war to bury.',
    description: 'Bestselling crime author Sarah K. Larsson joins us for an evening of suspense and coffee. Discover her methods for establishing psychological tension, pacing slow-burn conspiracies, and building secondary thriller hooks.',
    dateTime: '2026-07-06T20:00:00Z',
    durationMinutes: 60,
    expectedAudience: '200+ International Luxury Mystery Enthusiasts',
    zoomLink: 'https://zoom.us/j/9384729186',
    googleMeetLink: 'https://meet.google.com/abc-defg-hjl',
    status: 'upcoming',
    slug: 'echoes-of-midnight',
    seoTitle: 'Sarah K. Larsson Spotlight Event | Nordic Noir & Suspense',
    seoDescription: 'Meet international bestseller Sarah K. Larsson in a premium private spotlight to discuss setting atmosphere and pacing tense Scandinavian mystery novels.'
  },
  {
    id: 'up-4',
    title: 'Fragments of Eternity',
    authorName: 'Julian C. Alvarez',
    authorBio: 'Julian C. Alvarez is a modern luxury magical realist and essayist. His poetic prose style has been praised by the New York Times as \"hypnotic and thoroughly transcendent.\" He hosts literary salons in Madrid and NYC.',
    authorSocials: { twitter: '@julian_alvarez_writes', website: 'https://julianalvarez.org' },
    bookCoverColor: 'from-slate-900 via-teal-950 to-slate-950 text-teal-200 border-teal-500/20',
    bookGenre: 'Literary Fiction / Magical Realism',
    bookSummary: 'In a timeless city carved from marble, citizens barter with their memories, exchanging five-year blocks of childhood for brief masterpieces of artistic genius that only last twenty-four hours.',
    description: 'Embode yourself in luxury magical realism. Julian Alvarez will lead an intimate discussion on prose styling, rhythm, metaphorical writing, and maintaining commercial appeal while pushing experimental bounds.',
    dateTime: '2026-07-18T19:30:00Z',
    durationMinutes: 90,
    expectedAudience: '120 - 160 Literary & Creative Writing Graduates',
    zoomLink: 'https://zoom.us/j/9384729187',
    googleMeetLink: 'https://meet.google.com/abc-defg-hjm',
    status: 'upcoming',
    slug: 'fragments-of-eternity',
    seoTitle: 'Julian C. Alvarez Spotlight: Magical Realism Masterclass',
    seoDescription: 'Witness a profound literary talk with Julian C. Alvarez discussing the intersection of memory trade, poetry, and artistic commercialism.'
  },

  // --- PAST EVENTS (20 Events archived) ---
  {
    id: 'past-1',
    title: 'Beyond The Silent Pages',
    authorName: 'Clara Oswald',
    authorBio: 'Clara Oswald is an award-winning historical novelist who spent ten years conducting primary source research in Parisian libraries to ground her critically-acclaimed Victorian dramatic mysteries.',
    bookCoverColor: 'from-orange-950 via-stone-900 to-amber-950 text-amber-200 border-amber-500/20',
    bookGenre: 'Historical Fiction / Drama',
    bookSummary: 'A forgotten archivist in 1890s Paris discovers a hidden diary sewn into the binding of a standard tax register. The diary outlines a planned royal heist, and the cryptic notes of a surveyor who went missing a week before the diary ceased.',
    description: 'Historical archives and secret histories discussed with bestselling author Clara Oswald.',
    dateTime: '2026-05-18',
    durationMinutes: 60,
    expectedAudience: '150 - 200',
    zoomLink: '#',
    googleMeetLink: '#',
    status: 'past',
    slug: 'beyond-the-silent-pages',
    recapSummary: 'A breathtakingly elegant session that left our community enchanted. Clara presented exclusive scans of her actual French research diaries and discussed the delicate balance of integrating factual events into romanticized plots.',
    audienceSize: 214,
    discussionTopics: [
      'Finding the authentic voice of late 19th-century intellectual Parisian society',
      'Research methods: Extracting vivid narrative emotional cues from static tax registers',
      'The ethics of crafting fictional narratives around real-life missing figures'
    ],
    keyTakeaways: [
      'Primary research shouldn\'t dictate the plot, it should perfume the environments.',
      'A character\'s vocabulary should reflect their socio-economic station, not just their intelligence.',
      'Sensory cues (e.g., the smell of coal-heated paper or damp wool) are the ultimate empathy anchors.'
    ],
    authorQuotes: [
      '\"Fiction enters where historical records exhaust themselves. The empty spaces in archives are where authors breathe life.\"',
      '\"An archivist is a detective who cannot arrest the culprit, only document the crime. An author handles the retribution.\"'
    ],
    readerReactions: [
      '\"I have never felt so close to Victorian Paris. Clara is a gem!\" - David L.',
      '\"This spotlight explained exactly how to avoid research dumps in historical manuscripts.\" - Emma G.'
    ],
    bookPurchaseUrl: 'https://amazon.com',
    hostNotes: 'Clara was a brilliant, articulate speaker. Her slides showing handwritten diaries from the Bibliothèque nationale de France elevated this from a book discussion into a high-end cultural event. Highly recommended.'
  },
  {
    id: 'past-2',
    title: 'Beneath Golden Skies',
    authorName: 'Theresa Vance',
    authorBio: 'Theresa Vance is a premium climate fiction and environmentalist author whose vivid prose captures the beauty and fragility of oceanic ecosystems. She resides in Hawaii.',
    bookCoverColor: 'from-emerald-950 via-slate-900 to-teal-950 text-emerald-100 border-emerald-500/20',
    bookGenre: 'Eco-Thriller / Cli-Fi',
    bookSummary: 'In a near-future archipelago where solar panels form the clouds of major capital cities, young divers locate a vast biological oasis that has adapted to feed exclusively on microplastics.',
    description: 'Dive deep into environmental fiction with Theresa Vance.',
    dateTime: '2026-05-05',
    durationMinutes: 60,
    expectedAudience: '100 - 150',
    zoomLink: '#',
    googleMeetLink: '#',
    status: 'past',
    slug: 'beneath-golden-skies',
    recapSummary: 'An intellectually stimulating evening analyzing cli-fi. Theresa lectured on scientific accuracy while asserting that narrative hope is a far stronger catalyst for change than post-apocalyptic dread.',
    audienceSize: 185,
    discussionTopics: [
      'Why eco-dystopian weariness needs to be combated with ecological proactive plots',
      'Translating marine biochemistry concepts into beautiful, fluid prose description',
      'Constructing hopeful protagonists in the face of macro climate shifts'
    ],
    keyTakeaways: [
      'Climate fiction must present solutions, not just catastrophes, to retain critical adult readership.',
      'Nature shouldn\'t be just a backdrop; it is an active character with agency and a timeline.',
      'The ocean\'s depths provide a perfect visual metaphor for the subconscious mind of the protagonist.'
    ],
    authorQuotes: [
      '\"If you only write about the ashes, people will close the book. You must write about the stubborn seed that refuses to burn.\"',
      '\"Water is the original storyteller. It retains every chemical scar we give it, and eventually, it reads them back to us.\"'
    ],
    readerReactions: [
      '\"Theresa reframed the entire way I think about climate fiction. Absolute gold!\" - Clara F.',
      '\"Intense, deeply researched, and beautifully poetic.\" - Arthur S.'
    ],
    bookPurchaseUrl: 'https://amazon.com',
    hostNotes: 'Theresa\'s serene presentation style sat in beautiful contrast with the urgent, high-stakes themes of her climate epic. One of our most active chat rooms to date.'
  },
  {
    id: 'past-3',
    title: 'The Forgotten Promise',
    authorName: 'Richard Thorne',
    authorBio: 'Richard Thorne is a cold-war history geek and veteran intelligence officer. He writes highly technical geo-political spy thrillers that make defense analysts look twice.',
    bookCoverColor: 'from-stone-900 via-neutral-905 to-slate-950 text-stone-200 border-neutral-700/20',
    bookGenre: 'Espionage Thriller / Historical',
    bookSummary: 'A veteran operative in Berlin, days before the fall of the wall, is tasked with purging an encryption ledger containing records of a deep-cover double agent code-named \'The Clockmaker\' who doesn\'t actually exist.',
    description: 'Cold war espionage with a real-life intelligence expert.',
    dateTime: '2026-04-20',
    durationMinutes: 90,
    expectedAudience: '220 - 250',
    zoomLink: '#',
    googleMeetLink: '#',
    status: 'past',
    slug: 'the-forgotten-promise',
    recapSummary: 'Richard stunned our audience with his inside knowledge of systemic intelligence practices, demonstrating how the best plot twists are derived from real administrative compromises.',
    audienceSize: 247,
    discussionTopics: [
      'Standard espionage tropes vs. the mundane bureaucratic reality of intelligence gathering',
      'Structuring multi-layered betrayals in long-form political series',
      'The emotional isolation of the lifelong undercover operative'
    ],
    keyTakeaways: [
      'The most lethal weapon in espionage is rarely a gun; it is an ignored file cabin folder.',
      'Suspense comes from the anticipation of discovery, not the event of betrayal itself.',
      'To build a credible villain, make their logic flawless and their motives deeply personal.'
    ],
    authorQuotes: [
      '\"The best spies don\'t look like James Bond. They look like accounting clerks who never arrive late.\"',
      '\"In diplomacy you trade words; in espionage you trade trust. The currency is always counterfeit.\"'
    ],
    readerReactions: [
      '\"Richard Thorne writes the cleverest plots in modern thrillers. Hearing him explain his flowcharts was mind-blowing.\" - James K.',
      '\"Unrivaled tension. I felt like I was in a concrete bunker in East Berlin.\" - Robert P.'
    ],
    bookPurchaseUrl: 'https://amazon.com',
    hostNotes: 'Richard\'s diagrams, detailing how he maps out timelines of multiple overlapping factions, were a treasure trove for aspiring writers.'
  },
  {
    id: 'past-4',
    title: 'Chasing Distant Suns',
    authorName: 'Elena Rostova',
    authorBio: 'Elena Rostova, born in Saint Petersburg and based in Munich, is a celebrated poet and speculative novelist. Her literature explores interstellar migration through the lens of diaspora and displacement.',
    bookCoverColor: 'from-violet-950 via-neutral-900 to-indigo-950 text-purple-200 border-violet-500/20',
    bookGenre: 'Speculative Diaspora / Space Opera',
    bookSummary: 'Centuries after leaving an uninhabitable Earth, a sub-caste of stellar engineers living in the asteroid rings of a gas giant struggle to preserve the concept of wood, soil, and autumn season.',
    description: 'Space opera meets literary diaspora.',
    dateTime: '2026-04-10',
    durationMinutes: 60,
    expectedAudience: '140',
    zoomLink: '#',
    googleMeetLink: '#',
    status: 'past',
    slug: 'chasing-distant-suns',
    recapSummary: 'Elena\'s session focused heavily on the poetics of science fiction, highlighting how the vocabulary of planetary science can highlight the emotional landscape of human longing and social displacement.',
    audienceSize: 156,
    discussionTopics: [
      'Using cosmological terminology as metaphorical vehicles for private grief',
      'The structural shift in societies that live in permanent low-gravity artificial habitats',
      'Preserving culture across generational interstellar journeys'
    ],
    keyTakeaways: [
      'Science fiction is not about predicting technology; it is about examining the human heart under pressure from technology.',
      'Linguistic evolution is vital: a society that has never stood under a blue sky will lack traditional natural idioms.',
      'Build setting through contrast: the sterile metallic halls of the station vs. the messy, luxurious memories of soil.'
    ],
    authorQuotes: [
      '\"To a child born on an asteroid, gravity is not a natural law; it is a paid municipal service.\"',
      '\"A spaceship is a terrarium of cultural memory. Choose what you pack very carefully.\"'
    ],
    readerReactions: [
      '\"Hypnotic. Elena is a literary poet masquerading as a science fiction novelist.\" - Laura D.',
      '\"This event made me weep. The concept of losing seasons of the year is so devastatingly beautiful.\" - Noah K.'
    ],
    bookPurchaseUrl: 'https://amazon.com',
    hostNotes: 'Elena\'s poetic readings of passages from the book made this session an auditory delight. She gave great insights into combining poetry and long-form fiction.'
  },
  {
    id: 'past-5',
    title: 'Shadows of Grace',
    authorName: 'Gabriel Vance',
    authorBio: 'Gabriel Vance is a novelist and screenwriter who specializes in historical mysteries centered around religious art, codices, and forgotten Renaissance guilds.',
    bookCoverColor: 'from-red-950 via-stone-900 to-amber-950 text-rose-200 border-red-500/20',
    bookGenre: 'Art Mystery / Thriller',
    bookSummary: 'When a restorer in Florence uncovers an ultra-thin layer of lead paint over a famous canvas, they reveal an alternative painting beneath, displaying a map to the lost treasury of a renegade cardinals council.',
    description: 'Renaissance mysteries and code-breaking.',
    dateTime: '2026-03-25',
    durationMinutes: 75,
    expectedAudience: '180',
    zoomLink: '#',
    googleMeetLink: '#',
    status: 'past',
    slug: 'shadows-of-grace',
    recapSummary: 'A fast-paced and highly visual discussion. Gabriel shared slides detailing the history of pigments, wood grain, and the specific historical conspiracies that inspired his Florentine hunt.',
    audienceSize: 198,
    discussionTopics: [
      'How changes in Renaissance paints match major socio-political shifts',
      'The technical challenges of restoring artwork while uncovering historic crimes',
      'Sustaining academic interest alongside high-octane thriller beats'
    ],
    keyTakeaways: [
      'The most successful historical mysteries use real objects with verifiable scientific anomalies.',
      'Let your protagonist be deeply flawed, but let their artistic expertise be absolute.',
      'Action is cheap; curiosity is gold. A riddle in a library can keep a reader awake longer than a high-speed car chase.'
    ],
    authorQuotes: [
      '\"The Renaissance was not just an era of beautiful statues; it was a black market of forbidden knowledge funded by the ultra-wealthy.\"',
      '\"Every brushstroke is a choice, and every choice leaves a shadow. We just have to know how to shine the light.\"'
    ],
    readerReactions: [
      '\"I went and researched pigment trade for three hours after this spotlight. Tremendous!\" - Julian T.',
      '\"Gabriel\'s passion is electric. He knows history like a scholar and plots like a screenwriter.\" - Victoria R.'
    ],
    bookPurchaseUrl: 'https://amazon.com'
  },
  {
    id: 'past-6',
    title: 'Letters Never Sent',
    authorName: 'Isabel Sterling',
    authorBio: 'Isabel Sterling is a master of epistolary, quiet family dramas. Her quiet, internal books have won praise for their psychological weight and breathtaking character studies.',
    bookCoverColor: 'from-amber-900 via-rose-955 to-stone-900 text-stone-100 border-rose-500/10',
    bookGenre: 'Epistolary / Family Drama',
    bookSummary: 'A daughter cataloging her late father\'s oceanfront cottage finds a trunk of unaddressed, stamp-less letters written to a famous Japanese architect, outlining an intense, decade-long professional double life.',
    description: 'The art of epistolary fiction and family secrets.',
    dateTime: '2026-03-12',
    durationMinutes: 60,
    expectedAudience: '120',
    zoomLink: '#',
    googleMeetLink: '#',
    status: 'past',
    slug: 'letters-never-sent',
    recapSummary: 'An intimate literary salon discussing the beauty of letters and postcards as structural frames for long-form novels.',
    audienceSize: 135,
    discussionTopics: [
      'Epistolary structures: Using raw correspondence to build narrative momentum',
      'The friction between hidden architecture and domestic family duty',
      'Designing layered characters whose written words contradict their outer life'
    ],
    keyTakeaways: [
      'Epistolary writing is the ultimate first-person experience: it represents exactly what a character wishes to present.',
      'The physical texture of letters (ink, paper grain, folding creases) should influence the character\'s pacing.',
      'Dynamic dramatic tension is built by what is left unsaid between the lines of correspondence.'
    ],
    authorQuotes: [
      '\"A letter is a time-capsule of a single mood. It is frozen, even if the sender changes their mind ten minutes later.\"',
      '\"We write letters when we cannot face the silence of a room. It is a bridge built with lines of ink.\"'
    ],
    readerReactions: [
      '\"A beautiful, restorative evening. It actually inspired me to start a letter writing club!\" - Peter V.',
      '\"Brilliantly parsed. Epistolary formats are hard, but Isabel made it feel like breathing.\" - Sophia M.'
    ],
    bookPurchaseUrl: 'https://amazon.com'
  },
  {
    id: 'past-7',
    title: 'Through Crimson Dreams',
    authorName: 'Nadia Thorne',
    authorBio: 'Nadia Thorne writes eerie gothic suspense novels set in the deep swamps of Louisiana. Her atmosphere-soaked prose has earned comparison to modern southern gothic legends.',
    bookCoverColor: 'from-red-950 via-neutral-900 to-stone-950 text-red-200 border-red-900/30',
    bookGenre: 'Gothic Suspense / Southern Noir',
    bookSummary: 'An antique map collector travels to a decaying plantation mansion to verify a legendary surveyor\'s ledger, only to discover that the surrounding Louisiana swamps are slowly shifting, rewriting their own borders.',
    description: 'Swamp gothic, mapmaking secrets, and Southern noir.',
    dateTime: '2026-02-28',
    durationMinutes: 60,
    expectedAudience: '160',
    zoomLink: '#',
    googleMeetLink: '#',
    status: 'past',
    slug: 'through-crimson-dreams',
    recapSummary: 'Nadia explained the geographical and historical realities of early Louisiana mapping cartography, exposing how the swamp is a living, devouring entity that actively challenges human concepts of linear property.',
    audienceSize: 172,
    discussionTopics: [
      'Southern Gothic tropes: Transcending caricatures into beautiful psychological realities',
      'The history of early American marsh mapping surveys',
      'The weight of inherited colonial guilt captured in grand decay architecture'
    ],
    keyTakeaways: [
      'Gothic fiction requires decay; a pristine house cannot host a ghost of the past.',
      'Sensory density: describe the insects, the humidity, and the sulfur smell of swamp silt to draw readers immediately into the terrain.',
      'A true gothic mystery is never solved; it is simply survived.'
    ],
    authorQuotes: [
      '\"Swamps don\'t accumulate history; they dissolve it. Land is solid, but water is a great editor.\"',
      '\"In Louisiana, the past isn\'t dead. It\'s just resting under two feet of warm muddy water.\"'
    ],
    readerReactions: [
      '\"Creepy, poetic, and utterly magical. Nadia\'s research on cartography was a huge bonus.\" - Sean H.',
      '\"This spotlight set a new standard for atmospheric design presentations. Simply incredible.\" - Lily T.'
    ],
    bookPurchaseUrl: 'https://amazon.com'
  },
  {
    id: 'past-8',
    title: 'The Hidden Truth',
    authorName: 'Alistair Vance',
    authorBio: 'Alistair Vance is a clinical ethicist and legal thriller novelist. His novels are used as ethical case studies in multiple law schools across North America.',
    bookCoverColor: 'from-slate-900 via-zinc-950 to-neutral-950 text-teal-200 border-teal-805/10',
    bookGenre: 'Legal Thriller / Medical Ethics',
    bookSummary: 'When a clinical trial auditor locates a hidden file indicating that a revolutionary genetic therapeutic therapy reverses aging but slowly wipes short-term memories of childhood, he must chose between public immortality and his own daughter\'s face.',
    description: 'Ethics, legal thrillers, and medical technology dilemmas.',
    dateTime: '2026-02-14',
    durationMinutes: 60,
    expectedAudience: '130',
    zoomLink: '#',
    googleMeetLink: '#',
    status: 'past',
    slug: 'the-hidden-truth',
    recapSummary: 'A fascinating and deeply ethical debate ensued. Alistair discussed real clinical trial processes and framed the writing of thrillers around agonizing, beautiful moral dilemmas.',
    audienceSize: 144,
    discussionTopics: [
      'The ethics of extreme health extension in literary narrative',
      'Legal research: Finding genuine loopholes in FDA classification systems',
      'Writing an unlikable protagonist whose intellect commands automatic empathy'
    ],
    keyTakeaways: [
      'A true dilemma is not a choice between good and evil; it is a choice between two competing goods, or two unavoidable evils.',
      'Law and medicine are great engines of tragedy because they represent humanity trying to code morality into systems.',
      'Use sterile environments (hospitals, courtrooms) to make intimate emotional conflicts feel even more stark.'
    ],
    authorQuotes: [
      '\"A pill that cures death but takes your mother\'s name is the ultimate deal. That is the kind of tragedy that drives literature.\"',
      '\"We don\'t fear science; we fear what our neighbors will do to us once they possess the science.\"'
    ],
    readerReactions: [
      '\"This sparked a 40-minute debate in the chat about medical ethics. Most engaging spotlight of the year!\" - David R.',
      '\"Insightful, highly legal, and deeply philosophical.\" - Brenda L.'
    ],
    bookPurchaseUrl: 'https://amazon.com'
  },
  {
    id: 'past-9',
    title: 'Flames Beyond Winter',
    authorName: 'Sora Tanaka',
    authorBio: 'Sora Tanaka is a fantasy writer and high-altitude climber. Her novels explore structural survival, high mountain folklore, and the fragile alliances of isolated civilizations.',
    bookCoverColor: 'from-blue-950 via-neutral-950 to-orange-950 text-orange-200 border-orange-500/20',
    bookGenre: 'Ethereal Fantasy / Survival',
    bookSummary: 'On an eternal ice mountain peak where settlements exist in high caves heated by volcanic steam vents, a young pathfinder must guide a diplomatic delegation through a blizzard to negotiate with a reclusive guild of thermal architects.',
    description: 'High-altitude world building and frozen folklore.',
    dateTime: '2026-01-30',
    durationMinutes: 75,
    expectedAudience: '150',
    zoomLink: '#',
    googleMeetLink: '#',
    status: 'past',
    slug: 'flames-beyond-winter',
    recapSummary: 'Sora\'s mountaineering experiences brought unprecedented realism to this survival epic. She demonstrated her physical climbing equipment and translated physiological effects of cold into sensory prose benchmarks.',
    audienceSize: 168,
    discussionTopics: [
      'How hypoxia and thin air shape the spiritual beliefs of mountain dwellers',
      'The architecture of snow, ice, and geo-thermal engineering in speculative fiction',
      'Structuring pacing around physical limits: energy, calories, and heat'
    ],
    keyTakeaways: [
      'Physical limitations are the mother of high-stakes plot pacing: cold is a timer that never stops ticking.',
      'Folklore starts where safety ends; isolated people populate the blind spots of their mountains with gods.',
      'Contrast active elements: the howling, frozen white exterior and the warm, golden volcanic steam tunnels.'
    ],
    authorQuotes: [
      '\"In high altitudes, survival is a negotiation, and the mountain has a final veto. Writing fantasy is quite similar.\"',
      '\"Folklore is just historical preservation wrapped inside a ghost story to make children listen.\"'
    ],
    readerReactions: [
      '\"Incredible survival details! I could literally feel the wind chill. Sora is amazing!\" - Timothy P.',
      '\"A beautiful masterclass in setting and environmental constraints.\" - Rachel S.'
    ],
    bookPurchaseUrl: 'https://amazon.com'
  },
  {
    id: 'past-10',
    title: 'When Silence Speaks',
    authorName: 'Aidan Sterling',
    authorBio: 'Aidan Sterling is a sound designer turned novelist. He focuses on audio-visual synesthesia, the physical structure of echo chambers, and mystery suspense novels.',
    bookCoverColor: 'from-stone-950 via-slate-900 to-indigo-950 text-indigo-200 border-indigo-400/10',
    bookGenre: 'Psychological Mystery',
    bookSummary: 'An acoustics professor hired to map the sound reverberations of an ancient desert cathedral uncovers an architectural anomaly: a sequence of stone pillars that cancels out all vocal sound, creating an echo chamber of total silence inside a thriving monastery.',
    description: 'Sound, silence, and structural mysteries.',
    dateTime: '2026-01-15',
    durationMinutes: 60,
    expectedAudience: '110',
    zoomLink: '#',
    googleMeetLink: '#',
    status: 'past',
    slug: 'when-silence-speaks',
    recapSummary: 'Aidan designed custom audio tracks for this event, playing ambient hums, reverbs, and silence structures to allow readers to feel the physical spaces outlined in his cathedral investigation.',
    audienceSize: 129,
    discussionTopics: [
      'Synesthesia: Translating auditory architecture into pure static prose description',
      'Acoustic engineering in historical temple design and sacred geometry',
      'The isolation of silent characters in hyper-vocal mystery formats'
    ],
    keyTakeaways: [
      'Silence is never empty; it holds the anticipation of noise and the physical hum of the listener\'s nervous system.',
      'Architecture controls psychology: high vaulted ceilings create a feeling of unimportance that temple designers purposefully weaponized.',
      'Describe sounds using physical weight and dynamic textures: a dry scrape, a hollow thud, or a heavy velvet dampening.'
    ],
    authorQuotes: [
      '\"Silence is the canvas of tension. The smallest click of a heel on marble becomes a gun-crack if you paint the silence deep enough.\"',
      '\"An architect doesn\'t just build walls; they trap air. And trapped air always has a sound.\"'
    ],
    readerReactions: [
      '\"The audio samples Aidan played made this event an immersive trip. I will never read the same way!\" - Michael C.',
      '\"Fascinating, sensory, and highly original sound philosophy.\" - Nina B.'
    ],
    bookPurchaseUrl: 'https://amazon.com'
  },
  {
    id: 'past-11',
    title: 'The Broken Compass',
    authorName: 'Evelyn Vance',
    authorBio: 'Evelyn Vance is a nautical historian who sails classical schooners in her spare time. Her maritime fiction captures the sea with unmatched maritime terms and detail.',
    bookCoverColor: 'from-slate-900 via-blue-955 to-slate-950 text-blue-200 border-blue-500/20',
    bookGenre: 'Adventure / Historical Maritime',
    bookSummary: 'During the age of discovery, a navigator on a charted ship sailing through a permanent magnetic vortex must guide the crew using only the bioluminescence of migrating ocean squids.',
    description: 'Nautical folklore and ancient navigation guides.',
    dateTime: '2025-12-18',
    durationMinutes: 60,
    expectedAudience: '140',
    zoomLink: '#',
    googleMeetLink: '#',
    status: 'past',
    slug: 'the-broken-compass',
    recapSummary: 'Classic maritime survival discussed. Evelyn walked us through historic navigation instruments and explained how ancient mariners developed complex mapping mythology to keep squads coherent.',
    audienceSize: 151,
    bookPurchaseUrl: 'https://amazon.com'
  },
  {
    id: 'past-12',
    title: 'Kingdom of Ashes',
    authorName: 'Marcus Thorne',
    authorBio: 'Marcus Thorne is an editor and fantasy writer living in the Scottish Highlands. His medieval-modern allegories are celebrated for their dry political intrigue and complex royal hierarchies.',
    bookCoverColor: 'from-amber-950 via-red-955 to-zinc-950 text-orange-200 border-orange-500/20',
    bookGenre: 'Epic Fantasy / Political Drama',
    bookSummary: 'Two royal siblings in a desert valley heated by permanent volcanic gas vents struggle to maintain control of a charcoal monopoly that provides the sole heating for the surrounding territories.',
    description: 'Medieval resource politics and character-driven fantasy.',
    dateTime: '2025-12-04',
    durationMinutes: 90,
    expectedAudience: '190',
    zoomLink: '#',
    googleMeetLink: '#',
    status: 'past',
    slug: 'kingdom-of-ashes',
    recapSummary: 'Marcus hosted a great discussion on resource bottlenecks as world-building structures, showing that coal, grain, and water trade make for better political friction than magical glowing rings.',
    audienceSize: 202,
    bookPurchaseUrl: 'https://amazon.com'
  },
  {
    id: 'past-13',
    title: 'Into The Quiet Storm',
    authorName: 'Sarah Sterling',
    authorBio: 'Sarah Sterling is a meteorologist and survival author. In addition to forecasting severe weather, she writes high-octane eco-thrillers about weather control and historical cyclones.',
    bookCoverColor: 'from-zinc-900 via-sky-955 to-neutral-950 text-sky-200 border-teal-500/20',
    bookGenre: 'Meteorological Thriller / Cli-Fi',
    bookSummary: 'An atmospheric scientist discovers that a historic sandstorm in the Sahara desert is not an organic meteorological weather pattern, but an coordinated synthetic air containment grid.',
    description: 'Weather wars and corporate eco-conspiracies.',
    dateTime: '2025-11-20',
    durationMinutes: 60,
    expectedAudience: '130',
    zoomLink: '#',
    googleMeetLink: '#',
    status: 'past',
    slug: 'into-the-quiet-storm',
    recapSummary: 'An eye-opening discussion on climate tech and weather modeling. Sarah explained cloud seeding practices and illustrated how easily weather phenomena can be weapons of geo-intelligence.',
    audienceSize: 141,
    bookPurchaseUrl: 'https://amazon.com'
  },
  {
    id: 'past-14',
    title: 'The Memory Keeper',
    authorName: 'Julian Larsson',
    authorBio: 'Julian Larsson is a philosopher, cognitive scientist, and tech-thriller author. His works focus on memory, synaptic tracking, and the philosophical boundaries of artificial intelligence.',
    bookCoverColor: 'from-violet-955 via-indigo-950 to-neutral-950 text-indigo-200 border-indigo-500/20',
    bookGenre: 'Philosophical Sci-Fi / Sci-Fi',
    bookSummary: 'In a society where traumatic memories can be isolated, clinical therapists sell blocks of unallocated neural space to commercial advertisements, turning the dreams of low-income citizens into billboards.',
    description: 'Memory monetizing, biotech capitalism, and sci-fi.',
    dateTime: '2025-11-06',
    durationMinutes: 75,
    expectedAudience: '170',
    zoomLink: '#',
    googleMeetLink: '#',
    status: 'past',
    slug: 'the-memory-keeper',
    recapSummary: 'Julian presented a highly ethical exploration of mind-mapping technology, detailing the chilling commercialization of mental spaces.',
    audienceSize: 188,
    bookPurchaseUrl: 'https://amazon.com'
  },
  {
    id: 'past-15',
    title: 'Secrets of Hollow Creek',
    authorName: 'Clara Vance',
    authorBio: 'Clara Vance is a mystery writer who spent fifteen years as a criminal investigator in upstate New York. Her gothic cold-case thrillers are known for their extreme attention to procedural fidelity.',
    bookCoverColor: 'from-stone-900 via-teal-950 to-neutral-950 text-teal-200 border-teal-500/20',
    bookGenre: 'Cold-Case Mystery / Police Procedural',
    bookSummary: 'A detective return back to her hometown to investigate a cold case from 1982, only to find that the local county court records have been systematically replaced by maps depicting land that doesn\'t exist.',
    description: 'Upstate cold cases, document forged, and realistic mystery.',
    dateTime: '2025-10-23',
    durationMinutes: 60,
    expectedAudience: '150',
    zoomLink: '#',
    googleMeetLink: '#',
    status: 'past',
    slug: 'secrets-of-hollow-creek',
    recapSummary: 'A gripping session detailing police investigator procedures. Clara showed standard file archive templates and reviewed how county records are preserved and why land grab schemes make for excellent mystery motives.',
    audienceSize: 164,
    bookPurchaseUrl: 'https://amazon.com'
  },
  {
    id: 'past-16',
    title: 'Before Tomorrow Ends',
    authorName: 'Richard Alvarez',
    authorBio: 'Richard Alvarez is a romance and domestic tragedy writer whose prose focuses on the beauty of mundane temporary moments. He loves vintage cameras, vinyl records, and late autumn in Japan.',
    bookCoverColor: 'from-zinc-950 via-rose-955 to-slate-950 text-rose-200 border-rose-500/20',
    bookGenre: 'Contemporary Fiction / Tragedy',
    bookSummary: 'A terminal photographer spends his final year taking portraits of people right as they hear the most important news of their lives, creating a collection of raw human expressions before he disappears.',
    description: 'Human emotion, vintage photography, and temporary beauty.',
    dateTime: '2025-10-09',
    durationMinutes: 60,
    expectedAudience: '120',
    zoomLink: '#',
    googleMeetLink: '#',
    status: 'past',
    slug: 'before-tomorrow-ends',
    recapSummary: 'An emotionally heavy, highly rewarding night. Richard discussed photographic aesthetics and the creative challenge of trying to capture invisible internal transitions in static text format.',
    audienceSize: 139,
    bookPurchaseUrl: 'https://amazon.com'
  },
  {
    id: 'past-17',
    title: 'Fragments of Eternity',
    authorName: 'Marcus Oswald',
    authorBio: 'Marcus Oswald is an experimental literary author who researches cybernetics and ancient philosophy. He resides in Vienna.',
    bookCoverColor: 'from-zinc-900 via-violet-955 to-zinc-950 text-violet-200 border-violet-500/20',
    bookGenre: 'Avant-Garde Literary Fiction',
    bookSummary: 'An antiquarian in modern Vienna discovers that his own antique grandfather clock ticks out binary code translating to detailed biographies of residents born centuries after the clockmaker died.',
    description: 'Cybernetic antiquities and philosophical time.',
    dateTime: '2025-09-25',
    durationMinutes: 75,
    expectedAudience: '90 - 120',
    zoomLink: '#',
    googleMeetLink: '#',
    status: 'past',
    slug: 'fragments-of-eternity-legacy',
    recapSummary: 'Vienna historical philosophy met digital clocks. Marcus discussed clockwork movements, historical automation, and theories on modern digital determinism with our literary graduates.',
    audienceSize: 104,
    bookPurchaseUrl: 'https://amazon.com'
  },
  {
    id: 'past-18',
    title: 'When Silence Speaks',
    authorName: 'Nadia Rostova',
    authorBio: 'Nadia Rostova is an classical pianist and lyrical poet. She writes novels about musical devotion and the cost of isolated artistic expression.',
    bookCoverColor: 'from-neutral-900 via-rose-955 to-neutral-950 text-rose-300 border-rose-500/20',
    bookGenre: 'Historical / Musical Drama',
    bookSummary: 'In the grand opera houses of 19th-century Vienna, a mute tutor develops a tactile sign language utilizing piano key tempos and rhythms to communicate with a brilliant deaf performance heiress.',
    description: 'A gorgeous examination of sonic silence and musical sign language.',
    dateTime: '2025-09-11',
    durationMinutes: 60,
    expectedAudience: '130',
    zoomLink: '#',
    googleMeetLink: '#',
    status: 'past',
    slug: 'when-silence-speaks-music',
    recapSummary: 'Nadia sat at her real grand piano during the live Zoom, playing the specific compositions mentioned in her dramatic historic novel to illustrate how chords can denote specific complex nouns.',
    audienceSize: 154,
    bookPurchaseUrl: 'https://amazon.com'
  },
  {
    id: 'past-19',
    title: 'Flames Beyond Winter',
    authorName: 'Aidan Larsson',
    authorBio: 'Aidan Larsson is a Scandinavian historical folklorist. He catalogs early Nordic tales and weaves them into rich dark historical fantasies.',
    bookCoverColor: 'from-red-950 via-neutral-950 to-blue-955 text-sky-200 border-red-500/20',
    bookGenre: 'Nordic Fantasy / Folklore',
    bookSummary: 'In an isolated fjord where winter has lasted sixty years, thermal fishermen use deep deep-sea fire vents to keep their fishing nets defrosted and to ward off creatures that thrive in frozen darkness.',
    description: 'Scandinavian winters and bioluminescent folklore mysteries.',
    dateTime: '2025-08-28',
    durationMinutes: 90,
    expectedAudience: '160',
    zoomLink: '#',
    googleMeetLink: '#',
    status: 'past',
    slug: 'flames-beyond-winter-folk',
    recapSummary: 'Aidan spoke about geothermal vents in Nordic ocean history and reviewed original medieval sketches of sea monsters, outlining how standard survival tactics inspire ancient monster folklore.',
    audienceSize: 178,
    bookPurchaseUrl: 'https://amazon.com'
  },
  {
    id: 'past-20',
    title: 'Secrets of Hollow Creek',
    authorName: 'Theresa Sterling',
    authorBio: 'Theresa Sterling is a historical fiction and mystery author based in Virginia, obsessed with old state surveys and hidden cartography history.',
    bookCoverColor: 'from-stone-900 via-amber-955 to-neutral-950 text-amber-100 border-amber-950/20',
    bookGenre: 'Historical Mystery / Thriller',
    bookSummary: 'A cartography researcher determines that several historical maps of the Appalachian trail hold invisible watermarks that map out high-value mineral gold lines that the state surveyor stole from local farmers.',
    description: 'Gold conspiracies in early Appalachian maps.',
    dateTime: '2025-08-14',
    durationMinutes: 60,
    expectedAudience: '140',
    zoomLink: '#',
    googleMeetLink: '#',
    status: 'past',
    slug: 'secrets-of-hollow-creek-gold',
    recapSummary: 'An intense, highly historical review of Appalachian expansion. Theresa brought real historic land maps and explained how easy it was for professional surveyors to claim entire mountains and hide them via clever drafting choices.',
    audienceSize: 147,
    bookPurchaseUrl: 'https://amazon.com'
  }
];

export const initialTestimonials: Testimonial[] = [
  {
    id: 'test-1',
    authorName: 'Dr. Evelyn Sterling',
    authorGenre: 'Hard Science Fiction Author',
    authorBook: 'The Last Horizon',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200',
    text: 'Icon Book Club is the most professional and literary-focused author platform I have collaborated with. The audience was highly engaging, the production was pristine, and their outreach team was remarkably respectful. They don\'t just hype books; they cultivate profound literary discourse.',
    rating: 5,
    featured: true
  },
  {
    id: 'test-2',
    authorName: 'Clara Oswald',
    authorGenre: 'Historical Fiction Author',
    authorBook: 'Beyond The Silent Pages',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    text: 'I was hesitant when invited because many book clubs feel small or chaotic. Icon Book Club, however, is a premium media entity. They treated my research with immense respect, brought over 200 high-caliber readers to my live session, and their post-event archive page is a lifelong asset for my press kit.',
    rating: 5,
    featured: true
  },
  {
    id: 'test-3',
    authorName: 'Richard Thorne',
    authorGenre: 'Espionage Novelist',
    authorBook: 'The Forgotten Promise',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    text: 'Fidelity and precision matter, both in espionage and in literary promotion. Icon Book Club delivered on every level. The RSVP flow was flawless, the host was highly prepared, and the resulting reader engagement directly pushed us into Amazon’s top-seller slots for regional thrillers.',
    rating: 5,
    featured: true
  },
  {
    id: 'test-4',
    authorName: 'Elena Rostova',
    authorGenre: 'Speculative Diaspora Author',
    authorBook: 'Chasing Distant Suns',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
    text: 'As a writer exploring heavy themes of displacement and diaspora, I rarely find spaces that capture the nuances of my prose. Icon Book Club\'s host had done deep research, asking questions that felt like an academic panel rather than a sales pitch. Highly elite experience.',
    rating: 5,
    featured: false
  },
  {
    id: 'test-5',
    authorName: 'Sarah K. Larsson',
    authorGenre: 'Nordic Noir Bestseller',
    authorBook: 'Echoes of Midnight',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200',
    text: 'Icon Book Club provided me with a highly targeted and responsive focus of book lovers. The design of their website, the aesthetic of their marketing files, and the warmth of their staff are elite. Authors, apply immediately.',
    rating: 5,
    featured: true
  }
];

export const initialFAQs: FAQ[] = [
  {
    id: 'faq-1',
    question: 'How do authors get selected for your spotlight sessions?',
    answer: 'Authors can apply directly through our application portal, or be nominated by our editorial scouts. We focus on authors with strong, research-driven narrative hooks, highly professional manuscripts, and unique perspectives across speculative fiction, high-end thriller, and literary fiction.',
    category: 'Application'
  },

  {
    id: 'faq-3',
    question: 'What happens during a live dynamic spotlight event?',
    answer: 'Events are highly polished 60-to-75 minute live virtual events hosted on our premium, custom webinar lines. It begins with a 35-minute intellectual host interview covering setting construction, prose structure and writer research. This is followed by a curated audience Q&A, and closes with a quick live reading and book purchase drive.',
    category: 'Event Format'
  },
  {
    id: 'faq-4',
    question: 'How large is the expected live audience for upcoming events?',
    answer: 'Depending on the genre and campaign size, our events attract between 120 and 250 highly attentive readers, editors, and fellow authors. We prioritize audience quality over raw numbers, ensuring every attendee is genuinely invested in raw storytelling and high-caliber books.',
    category: 'Audience & Reach'
  },
  {
    id: 'faq-5',
    question: 'How does the automatic past event archive boost active trust?',
    answer: 'Every completes event is permanently cataloged as an individual high-end recap page featuring audience statistics, discussed questions, key takeaways, and purchase CTAs. This archive acts as solid media proof that authors can share with their publishers, agents, and readers as ongoing press validation.',
    category: 'Archive'
  },
  {
    id: 'faq-6',
    question: 'What technical platform setup is used for the virtual meetings?',
    answer: 'We use high-definition Zoom Business and Google Meet Enterprise accounts with built-in noise isolation, custom branding themes, and automated standby screens to ensure the utmost professional aesthetic during the broadcast.',
    category: 'Technical'
  }
];

export const initialStats: ClubStats = {
  totalEvents: 24,
  totalAttendees: 4120,
  subscribersCount: 8450,
  upcomingCount: 4,
  pastCount: 20,
  satisfactionRate: 99.4,
  avgAudience: 171
};

export const partnerLogos = [
  { name: 'Literary Review Association', logo: 'LRA' },
  { name: 'Guild of Speculative Writers', logo: 'GSW' },
  { name: 'Modern Publisher Weekly', logo: 'MPW' },
  { name: 'Nordic Thriller Guild', logo: 'NTG' },
  { name: 'Independent Authors Alliance', logo: 'IAA' }
];

export const literaryQuotes = [
  {
    text: 'A book must be the axe for the frozen sea within us.',
    author: 'Franz Kafka'
  },
  {
    text: 'Whisper your truths into the ears of characters, and let them shout them to the world.',
    author: 'Evelyn Sterling'
  },
  {
    text: 'The blank page is not a threat; it is an open invitation to map a brand-new universe.',
    author: 'Marcus Vance'
  },
  {
    text: 'We read to know we are not alone; we write to prove that someone is listening.',
    author: 'Clara Oswald'
  }
];
