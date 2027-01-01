/**
 * Verified links and facts only.
 */

export const TWITCH = {
  channel: 'miftah_learning_corner',
  url: 'https://www.twitch.tv/miftah_learning_corner',
};

export const SOCIALS = [
  { name: 'Instagram', handle: '@miftahlearningcorner', url: 'https://www.instagram.com/miftahlearningcorner' },
  { name: 'Threads', handle: '@miftahlearningcorner', url: 'https://www.threads.com/@miftahlearningcorner' },
  { name: 'Twitch', handle: 'Miftah Learning Corner', url: TWITCH.url },
];
/** Facebook Page "Miftah Learning Corner" (ID 61588620476111), verified live 2026-11-22. */
export const FACEBOOK_URL = 'https://www.facebook.com/61588620476111';
SOCIALS.push({ name: 'Facebook', handle: 'Miftah Learning Corner', url: FACEBOOK_URL });

/** YouTube channel "Miftah Learning Corner" (ID UCbilZTAVrGvSqcbY3I6PxeQ), confirmed by the owner 2026-12-22. */
export const YOUTUBE_URL = 'https://www.youtube.com/@miftahlearningcorner';

/** Second album. Store links: '' hides the buttons. Official release is the
 *  DistroKid date, Friday December 18, 2026 (the Suno listing came earlier). */
export const KEY_TO_LIGHT = {
  title: 'Key To Light',
  artist: 'MIFTAH',
  trackCount: 10,
  released: '2026-12-18',
  presave: 'https://distrokid.com/hyperfollow/miftah/key-to-light-2',
  spotify: 'https://open.spotify.com/album/7pdU6tD3DhLD5oRuFWcuYx',
  apple: 'https://music.apple.com/us/album/key-to-light/6850246250',
};

/** Verified press contact. */
export const PRESS_EMAIL = 'miftahlearningcorner@gmail.com';

/**
 * Partners. Text cards until logo files arrive with permission.
 * AICP is a logo tile only — never called a partner in copy.
 */
export const PARTNERS = [
  { name: 'DigiTIES', note: 'Online school, grades 1–12.', url: 'https://digities.org/', logo: '/partners/digities.png', anchor: '/partners/#digities' },
  { name: 'Kuttab Academy', note: 'Arabic learning. Ahlan Arabic is its podcast.', url: 'https://www.kuttabacademy.com/', logo: '/partners/kuttab-academy.png', anchor: '/partners/#kuttab-academy' },
  { name: 'Ahlan Arabic', note: 'The Kuttab Academy podcast for beginner Arabic.', url: 'https://www.youtube.com/playlist?list=PLfDWkZGg322qgDbaN5LVcI2UqrmhoDHZ2', logo: '/partners/ahlan-arabic.jpg' },
  { name: 'Youth of Truth', note: '', url: 'https://fityatulhaq.org/', logo: '/partners/youth-of-truth.png' },
  { name: 'Evidence and Proofs', note: '', url: 'https://www.instagram.com/evidenceandproofs', logo: '/partners/evidence-and-proofs.jpg' },
];
export const AICP_TILE = { name: 'AICP', url: 'https://aicp.org/', logo: '/partners/aicp.jpg', anchor: '/partners/#aicp' };

/** Youth of Truth's North American chapters, each with its own logo and Instagram.
 * Logos are the chapters' Instagram profile images. */
export const YOT_CHAPTERS = [
  { state: 'Texas', handle: 'youthoftruthtx', url: 'https://www.instagram.com/youthoftruthtx', logo: '/partners/yot-texas.jpg' },
  { state: 'California', handle: 'youthoftruthca', url: 'https://www.instagram.com/youthoftruthca', logo: '/partners/yot-california.jpg' },
  { state: 'Philadelphia', handle: 'youthoftruthph', url: 'https://www.instagram.com/youthoftruthph', logo: '/partners/yot-philadelphia.jpg' },
  { state: 'Tennessee', handle: 'youthoftruthtn', url: 'https://www.instagram.com/youthoftruthtn', logo: '/partners/yot-tennessee.jpg' },
  { state: 'Montreal', handle: 'youthoftruthmtl', url: 'https://www.instagram.com/youthoftruthmtl', logo: '/partners/yot-montreal.jpg' },
  { state: 'Massachusetts', handle: 'youthoftruthma', url: 'https://www.instagram.com/youthoftruthma', logo: '/partners/yot-massachusetts.jpg' },
  { state: 'Florida', handle: 'youthoftruthfl', url: 'https://www.instagram.com/youthoftruthfl', logo: '/partners/yot-florida.jpg' },
  { state: 'Ohio', handle: 'youthoftruthohio', url: 'https://www.instagram.com/youthoftruthohio', logo: '/partners/yot-ohio.jpg' },
];

export const ALBUM = {
  title: 'Unlock Your Heart',
  artist: 'MIFTAH',
  slug: 'unlock-your-heart',
  spotify: 'https://open.spotify.com/album/19NkQYfGL2B4YWz9gZKfex',
  apple: 'https://music.apple.com/us/album/unlock-your-heart/6829016507',
  suno: 'https://tinyurl.com/ULHMLC',
  /** MIFTAH artist profile on Spotify. */
  spotifyArtist: 'https://open.spotify.com/artist/79nfZDXSi7ETOYg3J5J2D1',
  tracks: [
    { title: 'Peace On Our Guide' },
    { title: 'صلوا على هادينا', ar: true },
    { title: 'Not Worth It' },
    { title: 'Put It Down' },
    { title: 'Mercy in Victory' },
    { title: '313 (Heroes of Badr)' },
    { title: 'Broke In Two' },
    { title: 'طلع البدر علينا', ar: true, suffix: '(English Remix)' },
    { title: 'Signs All Around' },
    { title: 'True Love' },
    { title: 'أمتي', ar: true },
  ] as { title: string; ar?: boolean; suffix?: string }[],
  sunoExclusive: 'Keep Walking',
};

/** Profiles listed for search and AI tools only (Organization sameAs, llms.txt).
 *  Kept out of SOCIALS, which also builds the footer and the Connect page. */
export const EXTRA_PROFILES = [
  { name: 'YouTube (Miftah Learning Corner)', url: YOUTUBE_URL },
  { name: 'Spotify (MIFTAH)', url: ALBUM.spotifyArtist },
];

export const PLAYTEST_FORM =
  'https://docs.google.com/forms/d/e/1FAIpQLSewj-oe7fZDXR4LnKYz5Gk0hoGA_MHxBqSGhqkyHRPTS4Kn0Q/viewform';

/**
 * The Miftah Arcade. Each game plays inside the site at /play/<slug>/ (framed from its
 * own GitHub Pages address). Cabinet art: src/assets/games/<slug>.jpg, from the game's
 * own repo (scripts/import-adhkar.mjs). Descriptions use each game's own wording.
 */
export const GAMES = [
  {
    slug: 'adhkar-arcade',
    name: 'Adhkar Arcade',
    kind: 'Dhikr game',
    genre: 'Casual',
    blurb: 'Count your dhikr, raise a companion, and play skill games on arcade time.',
    howTo: [
      'Pick a remembrance and tap to count each repetition.',
      'Finish a dhikr’s count to earn arcade time and rewards.',
      'Work through the morning and evening remembrances each day.',
      'Spend your arcade time on the skill games.',
    ],
    url: 'https://miftahstudios.github.io/adhkar-arcade/',
    repo: 'miftahstudios/adhkar-arcade',
    status: 'live' as 'live' | 'playtest',
    // Playtest button under the game: off by default for new games.
    playtestLink: true,
  },
  {
    slug: 'madih-light',
    name: 'Madih Light',
    kind: 'Rhythm game · in playtest',
    genre: 'Rhythm',
    blurb: 'A one-tap rhythm game: guide a ribbon of light along a winding path and turn it on the beat.',
    howTo: [
      'Put your headphones on — the madih sets the beat.',
      'The light moves on its own. Tap, click or press Space to turn it at each corner.',
      'Turn on the beat: the closer your timing, the better. Each turn scores Perfect, Great or Good.',
      'Gather the gold sparks for points and Light. A stumble costs 25 Light, and the run ends at zero.',
      'Finish with Light left to open the next song. There are 40 in all.',
      'New to it? Practice uses the full first song and costs no Light.',
    ],
    // v2 brief says /madih-light/ but that 404s (re-checked Dec 8, 2026); /miftah-light/ is live.
    url: 'https://miftahstudios.github.io/miftah-light/',
    repo: 'miftahstudios/miftah-light',
    status: 'playtest' as 'live' | 'playtest',
    // Playtest button under the game: off by default for new games.
    playtestLink: true,
  },
  {
    slug: 'naqsh',
    name: 'Naqsh: Picture Logic',
    kind: 'Logic puzzle',
    genre: 'Puzzle',
    blurb: 'Use the number clues to fill the grid and reveal tile patterns, lanterns and domes.',
    howTo: [
      'The numbers beside each row and column give the runs of filled squares, in order.',
      'Fill the squares you know are in the picture; mark the ones you know are empty.',
      'Every puzzle is solved by thinking alone — no guessing needed.',
      'Solve without Check to earn a gold star and open the next courtyard.',
    ],
    url: 'https://miftahstudios.github.io/naqsh/',
    repo: 'miftahstudios/naqsh',
    status: 'live' as 'live' | 'playtest',
    // Playtest button under the game: off by default for new games.
    playtestLink: true,
  },
  {
    slug: 'souk-sums',
    name: 'Souk Sums: Market Maths',
    kind: 'Maths game · in playtest',
    genre: 'Learning',
    blurb: 'Count dates, balance the spice scales, give change and share caravan loads in a busy market.',
    howTo: [
      'Pick a stall: dates, spice scales, coins, cloth or caravan loads.',
      'Answer with the number pad, or add weights and coins by tapping.',
      'A wrong answer shows the working, then lets you try again.',
      'Finish with no mistakes for two stars; turn on Challenge mode to chase a third.',
    ],
    url: 'https://miftahstudios.github.io/souk-sums/',
    repo: 'miftahstudios/souk-sums',
    status: 'playtest' as 'live' | 'playtest',
    // Playtest button under the game: off by default for new games.
    playtestLink: true,
  },
  {
    slug: 'qanat',
    name: 'Qanat: Water Paths',
    kind: 'Puzzle game · in playtest',
    genre: 'Puzzle',
    blurb: 'Lay channel stones to bring water from the spring to the village, watering the fields on the way.',
    howTo: [
      'Pick a stone (straight, corner or crossing), then tap a square to lay it.',
      'Tap a laid stone to turn it; press and hold, or use Lift, to take it back.',
      'Press "Let the water flow". If it stops, the game shows you where.',
      'Water every field for two stars; turn on Flow mode to chase a third.',
    ],
    url: 'https://miftahstudios.github.io/qanat/',
    repo: 'miftahstudios/qanat',
    status: 'playtest' as 'live' | 'playtest',
    // Playtest button under the game: off by default for new games.
    playtestLink: true,
  },
  {
    slug: 'dune-rider',
    name: 'Dune Rider',
    kind: 'Racing game · in playtest',
    genre: 'Racing',
    blurb: 'Race a dirt bike across desert dunes, rocky wadis and lantern-lit nights. Lean to land your jumps and keep the engine cool.',
    howTo: [
      'Hold Go to ride and Brake to slow down; hold Turbo to go faster, but watch the engine heat.',
      'Palm shade and water cool the engine down.',
      'In the air, lean back or forward so the bike lands on both wheels. Lean all the way round on a big jump for a flip.',
      'Keys: Space or → go, ← brake, Shift turbo, ↑ and ↓ lean, R restart, Esc pause.',
      'Beat the silver and gold times for more stars, and race your own ghost.',
    ],
    url: 'https://miftahstudios.github.io/dune-rider/',
    repo: 'miftahstudios/dune-rider',
    status: 'playtest' as 'live' | 'playtest',
    // Playtest button under the game: off by default for new games.
    playtestLink: true,
  },
  {
    slug: 'just-rule',
    name: 'Just Rule',
    kind: 'Strategy game · in playtest',
    genre: 'Strategy',
    blurb: 'Rule a valley fairly: grow food, earn your people\'s trust and unite 14 provinces, one season at a time.',
    howTo: [
      'Choose a house and a game length, then tap a province to give orders.',
      'Irrigate for bigger harvests, recruit soldiers and keep taxes fair.',
      'Check the forecast before you march: the stronger side always wins, never luck.',
      'Rule well and free provinces next door will join you in peace.',
      'Store food for Winter. Hold the most provinces after 8 years to win.',
    ],
    url: 'https://miftahstudios.github.io/just-rule/',
    repo: 'miftahstudios/just-rule',
    status: 'playtest' as 'live' | 'playtest',
    // Playtest button under the game: off by default for new games.
    playtestLink: true,
  },
  {
    slug: 'guard-the-lanterns',
    name: 'Guard the Lanterns',
    kind: 'Tower defence · in playtest',
    genre: 'Strategy',
    blurb: 'Place lantern guards, upgrade them and turn the shadows back with light until dawn.',
    howTo: [
      'Pick a guard from the shop, then tap a stone tile to place it.',
      'Press Start. Guards turn shadows back with light and earn coins for you.',
      'Tap a placed guard to upgrade it. Each guard has three paths.',
      'Veiled and Ironclad shadows need the right kind of light, so mix your guards.',
      'Each shadow that reaches the stand puts out a lantern. Keep at least one lit through round 30.',
    ],
    url: 'https://miftahstudios.github.io/guard-the-lanterns/',
    repo: 'miftahstudios/guard-the-lanterns',
    status: 'playtest' as 'live' | 'playtest',
    // Playtest button under the game: off by default for new games.
    playtestLink: true,
  },
  {
    slug: 'sirocco-rush',
    name: 'Sirocco Rush',
    kind: 'Flying game · in playtest',
    genre: 'Casual',
    blurb: 'Strap on a wind-pack and carry the satchel over the souk rooftops and across the canyon.',
    howTo: [
      'Hold Space, the mouse button or the screen to climb. Let go to sink.',
      'Fly around spark gates and festival rockets. One hit ends the run.',
      'A thin flicker means a sunbeam is about to light up, so move above or below it.',
      'The sign on the right shows how high the next rocket will fly.',
      'Collect dirhams to change the look of your wind-pack. The course never changes, so you can learn it.',
    ],
    url: 'https://miftahstudios.github.io/sirocco-rush/',
    repo: 'miftahstudios/sirocco-rush',
    status: 'playtest' as 'live' | 'playtest',
    // Playtest button under the game: off by default for new games.
    playtestLink: true,
  },
  {
    slug: 'sharbat-stall-classic',
    name: 'The Sharbat Stall',
    kind: 'Cooking game · in playtest',
    genre: 'Casual',
    blurb: 'Run a drinks stall in the souk: take the order, pour it, stir it, top it and serve it with care.',
    howTo: [
      'Tap a waiting customer to take their ticket.',
      'At POUR, drag a cup down, hold the jar to fill it to the line and drag in the extras.',
      'At STIR, pull the cup out while the needle is in the green zone.',
      'At TOP, circle over the cup to swirl the ashta, then add the syrup and toppings on the ticket.',
      'Serve it for marks and tips. Spend your dirhams in the souk shop between days.',
    ],
    url: 'https://miftahstudios.github.io/sharbat-stall-classic/play/sharbat-stall-classic/',
    repo: 'miftahstudios/sharbat-stall-classic',
    status: 'playtest' as 'live' | 'playtest',
    // Playtest button under the game: off by default for new games.
    playtestLink: true,
  },
  {
    slug: 'masjid-valley',
    name: 'Masjid Valley',
    kind: 'Farming game · in playtest',
    genre: 'Adventure',
    blurb: 'Look after a small farm, get to know your neighbours and restore the valley\'s old masjid together.',
    howTo: [
      'Walk with the arrow keys or WASD. On a phone, use the buttons on screen.',
      'Press C to use a tool: till the soil, plant seeds and water them every day.',
      'Press X to talk to people, open doors and pick things up.',
      'Bring stone, timber, grain and dirhams to the Restoration Board in the masjid courtyard.',
      'Sleep in your cottage to start a new day. The game saves each night.',
    ],
    url: 'https://miftahstudios.github.io/masjid-valley/',
    repo: 'miftahstudios/masjid-valley',
    status: 'playtest' as 'live' | 'playtest',
    // Playtest button under the game: off by default for new games.
    playtestLink: true,
  },
  {
    slug: 'fanous',
    name: 'Fanous: The Lantern Maze',
    kind: 'Maze game · in playtest',
    genre: 'Arcade',
    blurb: 'Guide a small lantern through the old souk courtyard and gather every date before the Shadows catch its light.',
    howTo: [
      'Steer with the arrow keys or WASD. On a phone, swipe, or tap the way you want to go.',
      'Gather every date in the courtyard to set the iftar table and clear the night.',
      'Pick up a Great Lantern to flare. While you glow, you can turn the Shadows back for points.',
      'The side alleys join up, and Shadows are slow inside them. Use them to get away.',
      'Nothing is random. Learn how each Shadow moves and you can plan your route.',
    ],
    url: 'https://miftahstudios.github.io/fanous/play/fanous/',
    repo: 'miftahstudios/fanous',
    status: 'playtest' as 'live' | 'playtest',
    // Playtest button under the game: off by default for new games.
    playtestLink: true,
  },
  {
    slug: 'hisn',
    name: 'Hisn: The Sealed Fortress',
    kind: 'Puzzle adventure · in playtest',
    genre: 'Puzzle',
    blurb: 'Explore an empty mountain fortress, solve its locks and lifts, and bring the Book of Routes safely home.',
    howTo: [
      'Tap anything in the room to look at it. Tap a door to go through.',
      'Choose LOOK, TAKE, OPEN or USE, then tap a thing in the room. The keys L, T, O and U do the same.',
      'To use an item, tap it in your bag, then tap the thing you want to use it on.',
      'Read every carving and note. They are copied into your journal, and the clues you need are there.',
      'There are no enemies and you cannot get stuck. Leave before the 40th bell for the early ending.',
    ],
    url: 'https://miftahstudios.github.io/hisn/play/hisn/',
    repo: 'miftahstudios/hisn',
    status: 'playtest' as 'live' | 'playtest',
    // Playtest button under the game: off by default for new games.
    playtestLink: false,
  },
];

/** Alt text for each game's cover art (src/assets/games/<slug>.jpg). Update it when the art changes. */
export const GAME_ART_ALT: Record<string, string> = {
  'adhkar-arcade': 'Rows of neon-lit arcade cabinets in a dark, misty hall',
  'madih-light': 'A glowing light travelling along a zigzag green and gold path above red desert rocks',
  'naqsh': 'A number-clue grid puzzle filled in to show a gold geometric tile pattern',
  'souk-sums': 'A balance scale weighing three spice jars against gram weights, with coins below',
  'qanat': 'A winding water channel running from a spring past green fields to a small village',
  'dune-rider': 'Three dirt bike riders crossing desert dunes at sunset, one in mid-jump',
  'just-rule': 'A parchment-style map of a valley divided into named provinces with a river running through',
  'guard-the-lanterns': 'Hooded lantern guards defending a ring of lit lanterns from shadows on a stone floor',
  'sirocco-rush': 'A flyer with a wind-pack above souk rooftops, with gold coins and a bright sunbeam ahead',
  'sharbat-stall-classic': 'A finished iced drink topped with cream and a date on a stall counter, with order tickets above',
  'masjid-valley': 'Pixel-art title screen showing a white masjid with a blue dome and two minarets',
  'fanous': 'A small lit lantern in a green maze lined with dates, with four shadows nearby',
  'hisn': 'A stone fortress courtyard at night with wooden doors, an iron gate and a well',
};

/**
 * Watch series. Each series page lists its videos from src/data/videos.json
 * (sorted from the stream playlist by scripts/sort-videos.mjs). playlistId is optional.
 * Empty = no playlist player on the page.
 */
export const WATCH_SERIES = [
  {
    slug: 'nasheeds',
    name: 'Nasheeds',
    lede: 'Nasheeds from the Miftah Learning Corner stream — in English, Arabic and more.',
    playlistId: '',
  },
  {
    slug: 'reminders',
    name: 'Quick Reminders',
    lede: 'Short Islamic reminders you can watch on a short break.',
    playlistId: '',
  },
  {
    slug: 'shaykh-gilles',
    name: 'Test Your Knowledge',
    lede: 'Short quiz clips with Shaykh Gilles. Watch, answer, check yourself.',
    playlistId: '',
  },
  {
    slug: 'ahlan-arabic',
    name: 'Ahlan Arabic',
    lede: 'Beginner Arabic episodes from Kuttab Academy, featured on Miftah.',
    // From the v1 design packet (owner-verified link to the Kuttab Academy playlist).
    playlistId: 'PLfDWkZGg322qgDbaN5LVcI2UqrmhoDHZ2',
  },
];
