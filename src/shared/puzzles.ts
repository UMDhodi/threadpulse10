export type SubredditCategory =
  | 'Hobbies & Craft'
  | 'Tech & Code'
  | 'Mind & Ideas'
  | 'Food & Drink'
  | 'Gaming & Geek'
  | 'Visuals & Design'
  | 'Wholesome & Weird'
  | 'Science & History';

export type PuzzleEntry = {
  id: string;
  subreddit: string;
  aliases: string[];
  category: SubredditCategory;
  memberTier: string;
  upvoteRatio: number;
  vibeEmojis: [string, string, string];
  flair: string;
  postTitle: string;
  topComment: string;
  topReply: string;
  communityRuleOrJoke: string;
  funFact: string;
};

export type CatalogSubreddit = {
  subreddit: string;
  category: SubredditCategory;
  aliases?: string[];
};

const EPOCH_UTC_MS = Date.UTC(2026, 10, 11); // 2026-11-11

export const MAX_GUESSES = 5;

export const PUZZLE_BANK: PuzzleEntry[] = [
  {
    id: 'mechanicalkeyboards',
    subreddit: 'MechanicalKeyboards',
    aliases: ['mechkeyboards', 'mk', 'mechanicalkeyboard'],
    category: 'Hobbies & Craft',
    memberTier: '1.4M+ members',
    upvoteRatio: 96,
    vibeEmojis: ['⌨️', '🔊', '🎨'],
    flair: 'Endgame',
    postTitle:
      'Finally finished my gasket-mount 65% build with hand-lubed tactile switches!',
    topComment:
      'That deep thock sound test in the comments is dangerously bad for my wallet.',
    topReply:
      'Welcome to the rabbit hole. Wait until you join a 18-month keycap group buy.',
    communityRuleOrJoke:
      'No Cheeto fingers allowed. "Endgame" is a myth you tell yourself before buying board #7.',
    funFact:
      'One of Reddit’s most passionate hardware communities, famous for custom artisan keycaps and acoustic foam mods.',
  },
  {
    id: 'showerthoughts',
    subreddit: 'Showerthoughts',
    aliases: ['showerthought'],
    category: 'Mind & Ideas',
    memberTier: '30M+ members',
    upvoteRatio: 91,
    vibeEmojis: ['🚿', '💭', '🤯'],
    flair: 'Original',
    postTitle:
      'Your stomach thinks all potatoes are mashed if you chew them well enough.',
    topComment:
      'I hate that I read this at 2 AM and now I cannot stop thinking about it.',
    topReply: 'Wait until you realize your tongue rests on the roof of your mouth.',
    communityRuleOrJoke:
      'Automod rejects 90% of posts for being wordplay, unoriginal, or not an actual epiphany.',
    funFact:
      'Founded in 2011, it became one of the largest default-era communities for miniature everyday epiphanies.',
  },
  {
    id: 'programmerhumor',
    subreddit: 'ProgrammerHumor',
    aliases: ['programminghumor', 'devhumor'],
    category: 'Tech & Code',
    memberTier: '4M+ members',
    upvoteRatio: 94,
    vibeEmojis: ['💻', '🐛', '☕'],
    flair: 'Meme',
    postTitle:
      'Senior dev: "Just a quick 5-minute hotfix before Friday deployment."',
    topComment:
      'It works on my machine! Let us ship my laptop to production immediately.',
    topReply: 'Bonus points if the fix is deleting a single semicolon in prod.',
    communityRuleOrJoke:
      'Endless debates about tabs vs spaces, Vim exit strategies, and arrays starting at 0.',
    funFact:
      'Home to recurring jokes about CSS centering, Stack Overflow copy-pasting, and junior devs dropping production databases.',
  },
  {
    id: 'breadstapledtotrees',
    subreddit: 'BreadStapledToTrees',
    aliases: ['breadstapledtotree', 'bstt'],
    category: 'Wholesome & Weird',
    memberTier: '350K+ members',
    upvoteRatio: 98,
    vibeEmojis: ['🍞', '🌳', '📌'],
    flair: 'Sourdough / Oak',
    postTitle:
      'Classic white wonder slice on a backyard maple — crisp morning light.',
    topComment:
      'Clean staple placement, zero tearing on the crust. Solid 9/10 technique.',
    topReply: 'A true connoisseur of arboreal baking.',
    communityRuleOrJoke:
      'Strictly wholesome: must be actual bread, actual tree, and an actual staple. No nails or tortillas.',
    funFact:
      'Started as an absurd inside joke in 2017 and grew into a surprisingly strict photography-style hobby.',
  },
  {
    id: 'explainlikeimfive',
    subreddit: 'explainlikeimfive',
    aliases: ['eli5'],
    category: 'Mind & Ideas',
    memberTier: '22M+ members',
    upvoteRatio: 93,
    vibeEmojis: ['🧒', '🧠', '💡'],
    flair: 'Physics',
    postTitle:
      'Why does hot water freeze faster than cold water in certain conditions?',
    topComment:
      'Imagine a crowded room where everyone is sprinting versus walking calmly...',
    topReply:
      'Thank you! That analogy actually made thermodynamics click for me.',
    communityRuleOrJoke:
      'Not literally for 5-year-olds—answers should be friendly, jargon-free explanations for laypeople.',
    funFact:
      'Known everywhere by its 4-character acronym, it is one of the internet’s go-to places for plain-English science.',
  },
  {
    id: 'castiron',
    subreddit: 'castiron',
    aliases: ['castironcooking'],
    category: 'Food & Drink',
    memberTier: '650K+ members',
    upvoteRatio: 95,
    vibeEmojis: ['🍳', '🧈', '🔥'],
    flair: 'Slidey Eggs',
    postTitle:
      'Found this rusty 1940s skillet at an estate sale—3 rounds of flaxseed seasoning later!',
    topComment:
      'If your fried egg does not glide across the pan like an ice skater, add more butter.',
    topReply: 'Just cook bacon in it and stop worrying about the seasoning.',
    communityRuleOrJoke:
      'Half the posts are mirror-finish restoration photos, the other half are "did I ruin my pan?"',
    funFact:
      'The phrase "slidey eggs" is practically a rite of passage for new skillet owners here.',
  },
  {
    id: 'cozyplaces',
    subreddit: 'CozyPlaces',
    aliases: ['cozyplace'],
    category: 'Visuals & Design',
    memberTier: '3M+ members',
    upvoteRatio: 97,
    vibeEmojis: ['🕯️', '🌧️', '🛋️'],
    flair: 'OC',
    postTitle:
      'Rainy evening in my tiny attic reading nook with string lights and cedar shelves.',
    topComment:
      'I can practically hear the rain tapping on that skylight. Peak comfort.',
    topReply: 'Just needs a mug of hot cocoa and a sleeping cat.',
    communityRuleOrJoke:
      'Fairy lights, indoor plants, and rainy windows are the unofficial holy trinity.',
    funFact:
      'Creators must verify Original Content (OC) to keep the feed full of real lived-in spaces.',
  },
  {
    id: 'askhistorians',
    subreddit: 'AskHistorians',
    aliases: ['askhistorian'],
    category: 'Science & History',
    memberTier: '2M+ members',
    upvoteRatio: 98,
    vibeEmojis: ['📜', '🏛️', '📚'],
    flair: 'Medieval Europe',
    postTitle:
      'How did ordinary tavern-goers actually pay for drinks when small coins were scarce?',
    topComment:
      '[deleted] — (Moderator note: Answers here must be in-depth, sourced, and comprehensive.)',
    topReply:
      'Set a reminder for 12 hours—when a flaired expert shows up, it is worth the wait.',
    communityRuleOrJoke:
      'Famous for its strict moderation and "[removed]" comment graveyards that protect academic quality.',
    funFact:
      'Widely praised as one of the highest-quality Q&A forums on the entire internet.',
  },
  {
    id: 'mildlyinteresting',
    subreddit: 'mildlyinteresting',
    aliases: ['mildlyinterest'],
    category: 'Wholesome & Weird',
    memberTier: '23M+ members',
    upvoteRatio: 92,
    vibeEmojis: ['🤨', '📸', '✨'],
    flair: 'OC',
    postTitle:
      'This bell pepper I sliced open had a tiny, fully formed pepper growing inside it.',
    topComment:
      'Not exciting enough to gasp, too weird to ignore. Perfectly calibrated.',
    topReply: 'Rule 6 would like a word if your title includes any joke.',
    communityRuleOrJoke:
      'Titles must be strictly descriptive and never sensationalized—no "Look at this cool thing!"',
    funFact:
      'Famous for "banana for scale" comparisons and oddly satisfying grocery anomalies.',
  },
  {
    id: 'boardgames',
    subreddit: 'boardgames',
    aliases: ['boardgame'],
    category: 'Gaming & Geek',
    memberTier: '4.2M+ members',
    upvoteRatio: 94,
    vibeEmojis: ['🎲', '🃏', '📦'],
    flair: 'COMC',
    postTitle:
      'After 4 years in the hobby, my Kallax shelf is finally at capacity!',
    topComment:
      'Time to buy a second Kallax and pretend your unplayed "shelf of shame" does not exist.',
    topReply: 'Sleeving every card in Gloomhaven took longer than playing it.',
    communityRuleOrJoke:
      'COMC stands for "Check Out My Collection," and IKEA Kallax shelves are mandatory furniture.',
    funFact:
      'A hub for tabletop strategy fans, Kickstarter backers, and weekly game-night recommendations.',
  },
  {
    id: 'dataisbeautiful',
    subreddit: 'dataisbeautiful',
    aliases: ['dataisbeauty'],
    category: 'Visuals & Design',
    memberTier: '20M+ members',
    upvoteRatio: 89,
    vibeEmojis: ['📊', '📈', '🗺️'],
    flair: 'OC',
    postTitle:
      'I tracked every job application, interview, and rejection over 6 months (Sankey diagram).',
    topComment:
      'Great dataset, though a log scale on the Y-axis would make the trend clearer.',
    topReply: 'Obligatory comment about colorblind-friendly palettes!',
    communityRuleOrJoke:
      'Sankey diagrams of job hunts and dating apps are a rite of passage; pie charts get roasted.',
    funFact:
      'Requires OC creators to cite both their data source and the visualization tool used.',
  },
  {
    id: 'buyitforlife',
    subreddit: 'BuyItForLife',
    aliases: ['bifl'],
    category: 'Hobbies & Craft',
    memberTier: '2.1M+ members',
    upvoteRatio: 96,
    vibeEmojis: ['🥾', '🛠️', '⏳'],
    flair: 'Vintage',
    postTitle:
      'My grandfather’s 1974 thermos still keeps coffee piping hot on winter hikes.',
    topComment:
      'They really do not build appliances with metal gears like that anymore.',
    topReply: 'Wait—check the seal for lead solder on the older ones just in case!',
    communityRuleOrJoke:
      'Darn Tough socks, cast-iron pans, and 1980s Japanese rice cookers dominate the top posts.',
    funFact:
      'Dedicated to durable, repairable products that outlast planned obsolescence.',
  },
  {
    id: 'patientgamers',
    subreddit: 'patientgamers',
    aliases: ['patientgamer'],
    category: 'Gaming & Geek',
    memberTier: '650K+ members',
    upvoteRatio: 97,
    vibeEmojis: ['🎮', '🕰️', '💸'],
    flair: 'Review',
    postTitle:
      'Finally played Bioshock for the first time in 2026—got the complete edition for $4.',
    topComment:
      'No day-one bugs, all DLC included, and runs at 144fps on a potato.',
    topReply:
      'Waiting 5 years to play a masterpiece is the ultimate gaming superpower.',
    communityRuleOrJoke:
      'Strict rule: no posts about games released within the last 12 months.',
    funFact:
      'One of the friendliest gaming communities on Reddit, focused on thoughtful retrospectives.',
  },
  {
    id: 'houseplants',
    subreddit: 'houseplants',
    aliases: ['houseplant'],
    category: 'Hobbies & Craft',
    memberTier: '1.1M+ members',
    upvoteRatio: 97,
    vibeEmojis: ['🪴', '🌿', '☀️'],
    flair: 'New Leaf',
    postTitle:
      'My Monstera finally unfurled a fenestrated leaf after I moved it near the east window!',
    topComment:
      'That new leaf shine is pure serotonin. Watch out for fungus gnats in that soil!',
    topReply: 'Bottom-watering changed my entire plant parent life.',
    communityRuleOrJoke:
      'Everyone starts with one pothos and ends up with 47 plants and zero windowsill space.',
    funFact:
      'Known for cheering on every tiny sprout and rescuing clearance-rack ferns.',
  },
  {
    id: 'nosleep',
    subreddit: 'nosleep',
    aliases: ['no sleep'],
    category: 'Mind & Ideas',
    memberTier: '18M+ members',
    upvoteRatio: 93,
    vibeEmojis: ['🕯️', '🌲', '👻'],
    flair: 'Series',
    postTitle:
      'I took a night-shift job watching a fire lookout tower. Tonight I got a note in my own handwriting.',
    topComment:
      'OP, please lock the trapdoor and check the radio frequency—stay safe out there.',
    topReply: 'Do NOT follow the footsteps into the tree line, update us ASAP!',
    communityRuleOrJoke:
      'Everything is true here, even if it is not—commenters must stay in-character.',
    funFact:
      'Launched multiple bestselling horror books and podcasts from serialized Reddit stories.',
  },
  {
    id: 'espresso',
    subreddit: 'espresso',
    aliases: ['espressos'],
    category: 'Food & Drink',
    memberTier: '420K+ members',
    upvoteRatio: 95,
    vibeEmojis: ['☕', '⚙️', '⏱️'],
    flair: 'Bottomless Portafilter',
    postTitle:
      '18g in, 36g out in 29 seconds — first tiger-striped extraction with zero channeling!',
    topComment:
      'Looks syrupy! Now tell us the truth: how many times did you hear "grind finer" this week?',
    topReply: 'My humble college setup: just a $2,400 dual-boiler and a single-dose grinder.',
    communityRuleOrJoke:
      '"Grind finer" is the universal answer to 95% of troubleshooting posts.',
    funFact:
      'A haven for dial-in obsessions, WDT distribution tools, and latte art progress.',
  },
  {
    id: 'astrophotography',
    subreddit: 'astrophotography',
    aliases: ['astrophoto'],
    category: 'Science & History',
    memberTier: '2.4M+ members',
    upvoteRatio: 98,
    vibeEmojis: ['🌌', '🔭', '✨'],
    flair: 'Deep Space',
    postTitle:
      '14 hours of exposure on the Orion Nebula from my Bortle-5 backyard.',
    topComment:
      'The dust lanes in the core are razor-sharp. What tracker and filter stack did you use?',
    topReply: 'Clouds rolled in right after I aligned the mount, classic.',
    communityRuleOrJoke:
      'Every post requires full acquisition details—camera, telescope, mount, and integration time.',
    funFact:
      'Hobbyists routinely capture galaxies millions of light-years away using backyard rigs.',
  },
  {
    id: 'worldbuilding',
    subreddit: 'worldbuilding',
    aliases: ['worldbuild'],
    category: 'Gaming & Geek',
    memberTier: '1.3M+ members',
    upvoteRatio: 96,
    vibeEmojis: ['🗺️', '🐉', '✍️'],
    flair: 'Lore',
    postTitle:
      'Map of the Shattered Archipelago—where tides rise 40 feet every full moon.',
    topComment:
      'Love the trade wind arrows! How do coastal cities handle the monthly flood surges?',
    topReply: 'Rivers never split on the way to the sea—except maybe with magic!',
    communityRuleOrJoke:
      'Rule of thumb: someone will always critique your river hydrology on a fantasy map.',
    funFact:
      'A creative workshop for novelists, D&D dungeon masters, and sci-fi illustrators.',
  },
  {
    id: 'oddlysatisfying',
    subreddit: 'oddlysatisfying',
    aliases: ['satisfying'],
    category: 'Visuals & Design',
    memberTier: '10M+ members',
    upvoteRatio: 94,
    vibeEmojis: ['🧼', '🎯', '🌀'],
    flair: 'Smooth',
    postTitle:
      'Power-washing 20 years of moss off a cobblestone courtyard in one clean sweep.',
    topComment:
      'The fact that the video ended RIGHT before the final corner made my eye twitch.',
    topReply: 'Thank you for not cutting off two seconds too early!',
    communityRuleOrJoke:
      'Cutting a clip right before completion is considered a crime against humanity.',
    funFact:
      'Combines kinetic sand, lathe turning, calligraphy, and industrial precision loops.',
  },
  {
    id: 'woodworking',
    subreddit: 'woodworking',
    aliases: ['woodwork'],
    category: 'Hobbies & Craft',
    memberTier: '4.5M+ members',
    upvoteRatio: 97,
    vibeEmojis: ['🪚', '🪵', '📏'],
    flair: 'Fine Furniture',
    postTitle:
      'First dovetail jewelry box made from walnut and maple—only cried twice.',
    topComment:
      'Those joints are tight! Never point out the tiny flaw; nobody else would notice.',
    topReply: 'You can never have too many clamps.',
    communityRuleOrJoke:
      'Mandatory disclaimer: "Wood movement will tear that tabletop apart if you glue the breadboard ends."',
    funFact:
      'Celebrates everything from first-time shop jigs to heirloom hand-planed cabinetry.',
  },
  {
    id: 'baking',
    subreddit: 'Baking',
    aliases: ['bakers'],
    category: 'Food & Drink',
    memberTier: '1.7M+ members',
    upvoteRatio: 97,
    vibeEmojis: ['🥐', '🍰', '🧈'],
    flair: 'Recipe Included',
    postTitle:
      'Third attempt at laminated croissants—finally got that honeycomb crumb!',
    topComment:
      'Those layers are textbook! Drop the butter temperature tips please.',
    topReply: 'Looks bakery-window ready. Save me an almond one!',
    communityRuleOrJoke:
      'If you post a gorgeous cake without a crumb shot or recipe, the comments will politely riot.',
    funFact:
      'Known for being one of the warmest, most encouraging food communities on Reddit.',
  },
  {
    id: 'lockpicking',
    subreddit: 'lockpicking',
    aliases: ['lockpick'],
    category: 'Hobbies & Craft',
    memberTier: '380K+ members',
    upvoteRatio: 96,
    vibeEmojis: ['🔐', '🗝️', '🥋'],
    flair: 'Belt Request',
    postTitle:
      'First open on an American Lock 1100! That serrated pin feedback finally clicked.',
    topComment:
      'Nice open! Message the mods with a photo of the turned core for your Green Belt.',
    topReply: 'Remember Rule 2: never pick a lock that is currently in use!',
    communityRuleOrJoke:
      'Uses a martial-arts-style Belt Ranking system from White Belt up to Black Belt.',
    funFact:
      'Strict ethical code: no locks in use, no bypassing advice, purely sport and mechanical curiosity.',
  },
  {
    id: 'malefashionadvice',
    subreddit: 'malefashionadvice',
    aliases: ['mfa'],
    category: 'Visuals & Design',
    memberTier: '5.5M+ members',
    upvoteRatio: 91,
    vibeEmojis: ['🧥', '👞', '🧵'],
    flair: 'WAYWT',
    postTitle:
      'WAYWT: Chore coat, heavyweight selvedge denim, and Goodyear-welted boots.',
    topComment:
      'Great proportions on the jacket! A slight cuff on the jeans would clean up the break.',
    topReply: 'Uniqlo Oxford shirt + Killshots is still undefeated for beginners.',
    communityRuleOrJoke:
      'Famous for the "Basic Bastard" starter wardrobe and debating sleeve length down to the millimeter.',
    funFact:
      'Has guided millions of Redditors from oversized graphic tees to tailored fits.',
  },
  {
    id: 'minipainting',
    subreddit: 'minipainting',
    aliases: ['miniaturepainting'],
    category: 'Hobbies & Craft',
    memberTier: '950K+ members',
    upvoteRatio: 98,
    vibeEmojis: ['🎨', '🧙', '🖌️'],
    flair: 'NMM',
    postTitle:
      'Tried Non-Metallic Metal on this paladin’s breastplate—8 hours on one figure.',
    topComment:
      'The edge highlights are razor sharp! Thin your paints? You already mastered it.',
    topReply: 'Meanwhile my gray pile of shame grows larger every weekend.',
    communityRuleOrJoke:
      '"Two thin coats" is practically a sacred mantra here.',
    funFact:
      'Home to tabletop painters working on 28mm figures with single-hair brushes.',
  },
  {
    id: 'audiophile',
    subreddit: 'audiophile',
    aliases: ['audiophiles'],
    category: 'Tech & Code',
    memberTier: '2.1M+ members',
    upvoteRatio: 92,
    vibeEmojis: ['🎧', '🔊', '💿'],
    flair: 'Setup',
    postTitle:
      'Added acoustic panels and pulled my floorstanders 18 inches off the back wall.',
    topComment:
      'Room treatment beats a $3,000 cable upgrade every single day of the week.',
    topReply: 'Check your speaker toe-in and get a rug on that hardwood floor!',
    communityRuleOrJoke:
      'Snake-oil $500 power cables get roasted; speaker placement and room acoustics reign supreme.',
    funFact:
      'Bridges vintage hi-fi receivers, vinyl turntables, and modern room-correction DSP.',
  },
  {
    id: 'tea',
    subreddit: 'tea',
    aliases: ['teas'],
    category: 'Food & Drink',
    memberTier: '850K+ members',
    upvoteRatio: 97,
    vibeEmojis: ['🍵', '🫖', '🍃'],
    flair: 'Gongfu',
    postTitle:
      'Morning session with a 2018 aged raw pu-erh cake in my clay gaiwan.',
    topComment:
      'That amber liquor looks incredible—how many infusions did you get out of it?',
    topReply: 'Careful, once you go loose-leaf gongfu, tea bags feel like cardboard.',
    communityRuleOrJoke:
      'Tea pets—tiny clay figurines that you pour hot tea over for good luck—are beloved mascots.',
    funFact:
      'Covers everything from Japanese ceremonial matcha to Taiwanese high-mountain oolong.',
  },
  {
    id: 'learnprogramming',
    subreddit: 'learnprogramming',
    aliases: ['learnprog'],
    category: 'Tech & Code',
    memberTier: '4.1M+ members',
    upvoteRatio: 93,
    vibeEmojis: ['🖥️', '📖', '🚀'],
    flair: 'Success Story',
    postTitle:
      'After 14 months of building projects after work, I finally landed my first dev role!',
    topComment:
      'Huge congrats! Remember: nobody actually memorizes everything—reading docs is the real skill.',
    topReply: 'Escaping tutorial hell by building your own ugly app is the secret.',
    communityRuleOrJoke:
      '"Read the FAQ" and "stop watching 10-hour tutorials and build something" are daily advice.',
    funFact:
      'One of the largest self-taught software engineering support networks on the web.',
  },
  {
    id: 'gardening',
    subreddit: 'gardening',
    aliases: ['garden'],
    category: 'Hobbies & Craft',
    memberTier: '6.5M+ members',
    upvoteRatio: 97,
    vibeEmojis: ['🍅', '🐝', '🌻'],
    flair: 'Harvest',
    postTitle:
      'My $400 raised bed finally produced its first glorious $1.50 heirloom tomato!',
    topComment:
      'That first homegrown tomato tastes like pure summer—completely worth the squirrel wars.',
    topReply: 'Wait until you see the size of your zucchini if you blink for two days.',
    communityRuleOrJoke:
      'Every gardener jokes about spending $300 in soil and lumber to grow three cherry tomatoes.',
    funFact:
      'Posts span Zones 3 to 11, with seasonal seed swaps and pest-ID help.',
  },
  {
    id: 'penmanshipporn',
    subreddit: 'PenmanshipPorn',
    aliases: ['penmanship'],
    category: 'Visuals & Design',
    memberTier: '1.2M+ members',
    upvoteRatio: 96,
    vibeEmojis: ['✒️', '📝', '✨'],
    flair: 'Fountain Pen',
    postTitle:
      'Accidentally wrote the cleanest capital "G" of my entire life on a grocery receipt.',
    topComment:
      'Frame that receipt immediately. What ink and nib size are you using?',
    topReply: 'That flex-nib shading on the downstroke is hypnotic.',
    communityRuleOrJoke:
      'Often features a single accidental perfect letter surrounded by normal messy notes.',
    funFact:
      'Celebrates calligraphy, chalkboards, fountain pens, and satisfyingly neat lecture notes.',
  },
  {
    id: 'space',
    subreddit: 'space',
    aliases: ['astronomy'],
    category: 'Science & History',
    memberTier: '25M+ members',
    upvoteRatio: 95,
    vibeEmojis: ['🚀', '🪐', '🛰️'],
    flair: 'JWST',
    postTitle:
      'New infrared composite reveals star-forming pillars 6,500 light-years away.',
    topComment:
      'Every pixel in that background is an entire galaxy. Humbling beyond words.',
    topReply: 'Reminder that we are looking at light that left before human writing existed.',
    communityRuleOrJoke:
      'Sunday is reserved for space-themed images and amateur astrophotography.',
    funFact:
      'One of Reddit’s flagship science hubs for NASA, ESA, and rocket launch discussions.',
  },
  {
    id: 'daddit',
    subreddit: 'daddit',
    aliases: ['dads'],
    category: 'Wholesome & Weird',
    memberTier: '1.3M+ members',
    upvoteRatio: 99,
    vibeEmojis: ['👨‍👧', '🩺', '❤️'],
    flair: 'Achievement',
    postTitle:
      'Graduated from the NICU today after 28 days—heading home with our healthy little fighter!',
    topComment:
      'Welcome home, fellow dad! We are all cheering for you—get some sleep tonight.',
    topReply: 'The warmest corner of the internet strikes again.',
    communityRuleOrJoke:
      'Known for 99% upvote ratios, terrible dad jokes, and unconditional support.',
    funFact:
      'Widely cited across Reddit as the most wholesome, positive community on the platform.',
  },
  {
    id: 'vinyl',
    subreddit: 'vinyl',
    aliases: ['vinylrecords'],
    category: 'Hobbies & Craft',
    memberTier: '1.8M+ members',
    upvoteRatio: 93,
    vibeEmojis: ['💿', '🎶', '🛋️'],
    flair: 'Setup',
    postTitle:
      'Scored a mint 1973 first pressing at a flea market for $8—spinning it tonight.',
    topComment:
      'Awesome find! Just do not stack your records horizontally or they will warp.',
    topReply: 'Obligatory reminder to check your tracking force and brush the stylus.',
    communityRuleOrJoke:
      'Requires a 300-character comment on every photo post explaining why you love the album.',
    funFact:
      'Connects crate-diggers, turntable tinkerers, and album-art collectors.',
  },
  {
    id: 'sourdough',
    subreddit: 'Sourdough',
    aliases: ['sourdoughbread'],
    category: 'Food & Drink',
    memberTier: '520K+ members',
    upvoteRatio: 97,
    vibeEmojis: ['🍞', '🫧', '🔪'],
    flair: 'Crumb Shot',
    postTitle:
      '78% hydration country boule—finally nailed the ear and open honeycomb crumb!',
    topComment:
      'What is your starter’s name and how long did you bulk ferment at room temp?',
    topReply: 'Looks like a textbook Dutch oven bake. Pass the cultured butter!',
    communityRuleOrJoke:
      'Everyone names their wild-yeast starter (like "Bread Pitt") and obsesses over bulk fermentation.',
    funFact:
      'A cozy science lab for wild yeast, hydration percentages, and razor-blade scoring art.',
  },
  {
    id: 'dnd',
    subreddit: 'DnD',
    aliases: ['dungeonsanddragons'],
    category: 'Gaming & Geek',
    memberTier: '3.7M+ members',
    upvoteRatio: 95,
    vibeEmojis: ['🎲', '🐉', '⚔️'],
    flair: 'Game Tales',
    postTitle:
      'Our bard rolled a natural 20 to persuade the dragon to invest in a tavern franchise.',
    topComment:
      'The real boss monster of every campaign is scheduling a night when all 5 players are free.',
    topReply: 'As a forever DM, I felt that scheduling comment in my soul.',
    communityRuleOrJoke:
      'Rule 0: Never split the party, and always bring extra polyhedral dice.',
    funFact:
      'Shares character art, homebrew rules, and chaotic tabletop storytelling.',
  },
  {
    id: 'stardewvalley',
    subreddit: 'StardewValley',
    aliases: ['stardew'],
    category: 'Gaming & Geek',
    memberTier: '2.2M+ members',
    upvoteRatio: 98,
    vibeEmojis: ['🌾', '🐔', '💎'],
    flair: 'Farm Showcase',
    postTitle:
      'Year 4 on my Four Corners farm—finally unlocked the Golden Clock!',
    topComment:
      'Whatever you do, do NOT accidentally donate your very first Prismatic Shard to the museum.',
    topReply: 'Also: never check Pierre’s store on a Wednesday!',
    communityRuleOrJoke:
      'Universal consensus: Abigail eats rocks, Krobus is the best roommate, and JojaMart is evil.',
    funFact:
      'One of gaming’s friendliest communities, celebrating cozy farming and pixel-art perfection.',
  },
  {
    id: 'pixelart',
    subreddit: 'PixelArt',
    aliases: ['pixel'],
    category: 'Visuals & Design',
    memberTier: '1.6M+ members',
    upvoteRatio: 97,
    vibeEmojis: ['👾', '🎨', '🌆'],
    flair: 'OC',
    postTitle:
      'Cyberpunk ramen stall in 160×144 resolution using a 16-color palette.',
    topComment:
      'The dithering on that neon puddle reflection is chef’s kiss.',
    topReply: 'Every single pixel is doing heavy lifting here—love the animation loop!',
    communityRuleOrJoke:
      'Mixes strict retro palette limits with lush modern lighting and frame-by-frame animation.',
    funFact:
      'A showcase for indie game artists, Aseprite wizards, and nostalgic isometric scenes.',
  },
  {
    id: 'earthporn',
    subreddit: 'EarthPorn',
    aliases: ['earth'],
    category: 'Visuals & Design',
    memberTier: '24M+ members',
    upvoteRatio: 94,
    vibeEmojis: ['🏔️', '🌅', '🌲'],
    flair: 'OC',
    postTitle:
      'Alpine alpenglow over Moraine Lake at 5:42 AM after a 6-mile hike [4000×3000].',
    topComment:
      'Thought this was a painting until I zoomed in on the pine trees along the ridge.',
    topReply: 'Thank you for keeping the saturation natural instead of cranking it to 11!',
    communityRuleOrJoke:
      'Strict rule: zero people, roads, or buildings allowed in frame, and resolution must be in the title.',
    funFact:
      'Dedicated to untouched landscape photography from every corner of the globe.',
  },
  {
    id: 'homelab',
    subreddit: 'homelab',
    aliases: ['homelabs'],
    category: 'Tech & Code',
    memberTier: '920K+ members',
    upvoteRatio: 95,
    vibeEmojis: ['🖥️', '🔌', '📡'],
    flair: 'LabPorn',
    postTitle:
      'Cleaned up my 12U rack with custom-length Cat6a patch cables and a quiet Noctua fan swap.',
    topComment:
      'That cable management belongs in a museum. How many watts is it pulling at idle?',
    topReply: 'Wait until your spouse asks why the electric bill went up $40/month.',
    communityRuleOrJoke:
      'Running enterprise data-center servers in a closet just to host Plex and Pi-hole.',
    funFact:
      'Self-hosters sharing rack diagrams, Proxmox clusters, and fiber-optic upgrades.',
  },
  {
    id: 'todayilearned',
    subreddit: 'todayilearned',
    aliases: ['til'],
    category: 'Science & History',
    memberTier: '36M+ members',
    upvoteRatio: 92,
    vibeEmojis: ['📖', '🧠', '🌍'],
    flair: 'Verified',
    postTitle:
      'TIL Oxford University is older than the Aztec Empire by more than 200 years.',
    topComment:
      'Every time this fact pops up, it breaks my mental timeline of history.',
    topReply: 'Wait until you hear about sharks being older than trees and Saturn’s rings.',
    communityRuleOrJoke:
      'Every title must start with "TIL" and link to a reliable, non-recent source.',
    funFact:
      'One of Reddit’s original mega-communities for surprising, verifiable trivia.',
  },
  {
    id: 'lifeprotips',
    subreddit: 'LifeProTips',
    aliases: ['lpt'],
    category: 'Mind & Ideas',
    memberTier: '23M+ members',
    upvoteRatio: 88,
    vibeEmojis: ['💡', '🧰', '✅'],
    flair: 'Productivity',
    postTitle:
      'LPT: Keep a digital photo of your passport and driver’s license in an encrypted folder before traveling.',
    topComment:
      'The real LPT is always in the comments: also pack a spare charger in your personal item.',
    topReply: 'Saved me twice at international hotels!',
    communityRuleOrJoke:
      'Famous for the universal truth: "The real LPT is always in the comments."',
    funFact:
      'Crowdsources practical everyday hacks for travel, finance, and communication.',
  },
  {
    id: 'catswithjobs',
    subreddit: 'Catswithjobs',
    aliases: ['catswithjob'],
    category: 'Wholesome & Weird',
    memberTier: '1.9M+ members',
    upvoteRatio: 99,
    vibeEmojis: ['🐱', '💼', '🏪'],
    flair: 'Bodega Manager',
    postTitle:
      'Inventory supervisor sleeping on the warm receipt printer during his 12-hour shift.',
    topComment:
      'Give this hard-working gentleman a raise in tuna immediately.',
    topReply: 'He is clearly checking the structural integrity of the cardboard boxes.',
    communityRuleOrJoke:
      'Every feline must be "employed" in the title—from stationmaster to bread baker.',
    funFact:
      'Celebrates working bodega cats, library mascots, and "supervisors" across the world.',
  },
  {
    id: 'fountainpens',
    subreddit: 'fountainpens',
    aliases: ['fountainpen'],
    category: 'Hobbies & Craft',
    memberTier: '320K+ members',
    upvoteRatio: 98,
    vibeEmojis: ['✒️', '💧', '📓'],
    flair: 'New Pen Day',
    postTitle:
      'NPD! Custom-ground stub nib paired with shimmering emerald-teal ink on Tomoe River paper.',
    topComment:
      'That ink sheen is gorgeous! Hope you already have 40 notebooks to justify it.',
    topReply: 'NPD stands for New Pen Day—and NID is New Ink Day!',
    communityRuleOrJoke:
      'Known for ink-stained fingers, "Matchy-Matchy" pen-and-ink combos, and buttery nibs.',
    funFact:
      'A serene hobby corner devoted to analog writing, paper texture, and bottled inks.',
  },
  {
    id: 'lego',
    subreddit: 'lego',
    aliases: ['legos'],
    category: 'Hobbies & Craft',
    memberTier: '1.5M+ members',
    upvoteRatio: 96,
    vibeEmojis: ['🧱', '🚀', '🏰'],
    flair: 'MOC',
    postTitle:
      'Built a modular cyberpunk noodle shop MOC using only leftover Technic and City bricks.',
    topComment:
      'The illegal building techniques on that neon sign are pure genius.',
    topReply: 'MOC = My Own Creation, and this one deserves a spot on Ideas!',
    communityRuleOrJoke:
      'Strict etiquette: never call them "Legos" with an S, and watch out for brittle brown bricks.',
    funFact:
      'Unites childhood nostalgia with master-level architectural MOC engineering.',
  },
  {
    id: 'ramen',
    subreddit: 'ramen',
    aliases: ['ramens'],
    category: 'Food & Drink',
    memberTier: '410K+ members',
    upvoteRatio: 97,
    vibeEmojis: ['🍜', '🥚', '🥢'],
    flair: 'Homemade',
    postTitle:
      '18-hour tonkotsu broth with torched chashu, homemade alkaline noodles, and a 6-minute jammy egg.',
    topComment:
      'That ajitama egg yolk is literally glowing. Drop your tare ratio!',
    topReply: 'Worth every hour of simmering pork bones.',
    communityRuleOrJoke:
      'Obsessed with tare, aroma oil, noodle hydration, and the sacred 6.5-minute soft-boiled egg.',
    funFact:
      'Features both late-night instant noodle upgrades and Michelin-level scratch bowls.',
  },
  {
    id: 'crochet',
    subreddit: 'crochet',
    aliases: ['crocheting'],
    category: 'Hobbies & Craft',
    memberTier: '890K+ members',
    upvoteRatio: 98,
    vibeEmojis: ['🧶', '🪝', '🧣'],
    flair: 'FO',
    postTitle:
      'FO: Granny-square cardigan made from 14 skeins of merino—only 200 ends left to weave in!',
    topComment:
      'The tension on those stitches is immaculate! Weaving in ends is the true final boss.',
    topReply: 'FO = Finished Object, and WIP = Work In Progress!',
    communityRuleOrJoke:
      'Everyone has 6 unfinished WIPs in a basket while buying more yarn.',
    funFact:
      'Shares amigurumi plushies, blanket patterns, and cozy yarn-stash confessions.',
  },
  {
    id: 'pareidolia',
    subreddit: 'Pareidolia',
    aliases: ['facesinthings'],
    category: 'Wholesome & Weird',
    memberTier: '1.1M+ members',
    upvoteRatio: 96,
    vibeEmojis: ['👀', '🔌', '😮'],
    flair: 'Accidental Face',
    postTitle:
      'This bell pepper I sliced in half looks utterly horrified about its life choices.',
    topComment:
      'Once you see the tiny surprised face on that power outlet, you can never unsee it.',
    topReply: 'Top-tier everyday illusion—looks like a cartoon character!',
    communityRuleOrJoke:
      'Named after the psychological phenomenon of spotting faces in clouds, sinks, and toast.',
    funFact:
      'Turns mundane household objects into expressive little characters.',
  },
  {
    id: 'outoftheloop',
    subreddit: 'OutOfTheLoop',
    aliases: ['ootl'],
    category: 'Mind & Ideas',
    memberTier: '3.4M+ members',
    upvoteRatio: 94,
    vibeEmojis: ['❓', '📰', '🔍'],
    flair: 'Answered',
    postTitle:
      'What is going on with everyone suddenly posting pictures of frogs on Wednesdays?',
    topComment:
      'Answer: It started as a classic internet meme format in 2014 and became a weekly tradition...',
    topReply: 'Thanks for the unbiased breakdown—I missed the whole trend this week!',
    communityRuleOrJoke:
      'Top-level comments must start with "Answer:" and remain neutral and informative.',
    funFact:
      'The internet’s catch-up desk for viral memes, drama, and breaking cultural moments.',
  },
];

const EXTRA_CATALOG: CatalogSubreddit[] = [
  { subreddit: 'AskReddit', category: 'Mind & Ideas' },
  { subreddit: 'unpopularopinion', category: 'Mind & Ideas' },
  { subreddit: 'changemyview', category: 'Mind & Ideas', aliases: ['cmv'] },
  { subreddit: 'webdev', category: 'Tech & Code' },
  { subreddit: 'rust', category: 'Tech & Code' },
  { subreddit: 'reactjs', category: 'Tech & Code', aliases: ['react'] },
  { subreddit: 'linux', category: 'Tech & Code' },
  { subreddit: 'buildapc', category: 'Tech & Code' },
  { subreddit: 'mechanical_gifs', category: 'Tech & Code' },
  { subreddit: 'Cooking', category: 'Food & Drink' },
  { subreddit: 'seriouseats', category: 'Food & Drink' },
  { subreddit: 'fermentation', category: 'Food & Drink' },
  { subreddit: 'Coffee', category: 'Food & Drink' },
  { subreddit: 'Pizza', category: 'Food & Drink' },
  { subreddit: 'indiegames', category: 'Gaming & Geek' },
  { subreddit: 'roguelikes', category: 'Gaming & Geek' },
  { subreddit: 'Minecraft', category: 'Gaming & Geek' },
  { subreddit: 'retrocomputing', category: 'Gaming & Geek' },
  { subreddit: 'retrogaming', category: 'Gaming & Geek' },
  { subreddit: 'DesignPorn', category: 'Visuals & Design' },
  { subreddit: 'Art', category: 'Visuals & Design' },
  { subreddit: 'streetwear', category: 'Visuals & Design' },
  { subreddit: 'InteriorDesign', category: 'Visuals & Design' },
  { subreddit: 'MadeMeSmile', category: 'Wholesome & Weird' },
  { subreddit: 'aww', category: 'Wholesome & Weird' },
  { subreddit: 'KidsAreFuckingStupid', category: 'Wholesome & Weird' },
  { subreddit: 'whatisthisthing', category: 'Wholesome & Weird' },
  { subreddit: 'science', category: 'Science & History' },
  { subreddit: 'HistoryMemes', category: 'Science & History' },
  { subreddit: 'Archaeology', category: 'Science & History' },
  { subreddit: 'geology', category: 'Science & History' },
  { subreddit: 'biology', category: 'Science & History' },
  { subreddit: 'photography', category: 'Hobbies & Craft' },
  { subreddit: 'DIY', category: 'Hobbies & Craft' },
];

export const SUBREDDIT_CATALOG: CatalogSubreddit[] = [
  ...PUZZLE_BANK.map((entry) => ({
    subreddit: entry.subreddit,
    category: entry.category,
    aliases: entry.aliases,
  })),
  ...EXTRA_CATALOG,
];

export const normalizeGuess = (raw: string): string => {
  return raw
    .trim()
    .replace(/^\/?r\//i, '')
    .toLowerCase()
    .replace(/[\s_-]+/g, '');
};

export const getUtcDateKey = (date: Date = new Date()): string => {
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export const getPuzzleNumber = (dateKey: string): number => {
  const parts = dateKey.split('-').map((n) => Number.parseInt(n, 10));
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) {
    return 1;
  }
  const [year, month, day] = parts;
  if (year === undefined || month === undefined || day === undefined) {
    return 1;
  }
  const utcMs = Date.UTC(year, month - 1, day);
  const diffDays = Math.floor((utcMs - EPOCH_UTC_MS) / 86_400_000);
  return Math.max(1, diffDays + 1);
};

export const getDailyPuzzleIndex = (
  dateKey: string,
  total: number = PUZZLE_BANK.length
): number => {
  const puzzleNumber = getPuzzleNumber(dateKey);
  // Deterministic stride so consecutive days visit varied categories
  return ((puzzleNumber - 1) * 7) % total;
};

export const getDailyPuzzle = (dateKey: string): PuzzleEntry => {
  const index = getDailyPuzzleIndex(dateKey, PUZZLE_BANK.length);
  const entry = PUZZLE_BANK[index];
  if (!entry) {
    return PUZZLE_BANK[0]!;
  }
  return entry;
};

const seededHash = (str: string): number => {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};

export const getDailyCandidates = (dateKey: string): string[] => {
  const target = getDailyPuzzle(dateKey);
  const sameCategory = SUBREDDIT_CATALOG.filter(
    (s) =>
      s.category === target.category &&
      normalizeGuess(s.subreddit) !== normalizeGuess(target.subreddit)
  ).sort(
    (a, b) =>
      seededHash(`${dateKey}:${a.subreddit}`) -
      seededHash(`${dateKey}:${b.subreddit}`)
  );

  const otherCategories = SUBREDDIT_CATALOG.filter(
    (s) => s.category !== target.category
  ).sort(
    (a, b) =>
      seededHash(`${dateKey}:${a.subreddit}`) -
      seededHash(`${dateKey}:${b.subreddit}`)
  );

  const picks = [
    target.subreddit,
    ...sameCategory.slice(0, 3).map((s) => s.subreddit),
    ...otherCategories.slice(0, 4).map((s) => s.subreddit),
  ];

  return picks.sort(
    (a, b) => seededHash(`order:${dateKey}:${a}`) - seededHash(`order:${dateKey}:${b}`)
  );
};

export const getMaskedSubredditHint = (subreddit: string): string => {
  const chars = subreddit.split('');
  const revealed = chars.map((ch, idx) => {
    if (idx === 0) return ch;
    if (ch === '_') return '_';
    // Reveal uppercase word boundaries (camelCase / PascalCase)
    if (ch >= 'A' && ch <= 'Z') return ch;
    return '•';
  });
  return `r/${revealed.join(' ')} (${subreddit.length} chars)`;
};

export const findCatalogMatch = (rawGuess: string): CatalogSubreddit | null => {
  const norm = normalizeGuess(rawGuess);
  if (!norm) return null;

  for (const item of SUBREDDIT_CATALOG) {
    if (normalizeGuess(item.subreddit) === norm) {
      return item;
    }
    if (item.aliases?.some((alias) => normalizeGuess(alias) === norm)) {
      return item;
    }
  }
  return null;
};

export const evaluateGuess = (
  rawGuess: string,
  target: PuzzleEntry
): {
  matched: boolean;
  categoryMatch: boolean;
  normalizedDisplay: string;
  guessedCategory: SubredditCategory | null;
} => {
  const norm = normalizeGuess(rawGuess);
  const targetNorm = normalizeGuess(target.subreddit);
  const matched =
    norm === targetNorm ||
    target.aliases.some((alias) => normalizeGuess(alias) === norm);

  if (matched) {
    return {
      matched: true,
      categoryMatch: true,
      normalizedDisplay: `r/${target.subreddit}`,
      guessedCategory: target.category,
    };
  }

  const catalogMatch = findCatalogMatch(rawGuess);
  const cleanLabel = rawGuess.trim().replace(/^\/?r\//i, '');
  return {
    matched: false,
    categoryMatch: catalogMatch?.category === target.category,
    normalizedDisplay: catalogMatch
      ? `r/${catalogMatch.subreddit}`
      : `r/${cleanLabel}`,
    guessedCategory: catalogMatch ? catalogMatch.category : null,
  };
};
