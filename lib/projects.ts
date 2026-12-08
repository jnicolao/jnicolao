export const projectCategories = [
  "AI & Data",
  "Web Apps",
  "Open Source",
  "Client Work",
] as const;

export interface Project {
  title: string;
  category: (typeof projectCategories)[number];
  // Shown on the homepage, with only the first paragraph.
  featured?: boolean;
  // One or two short paragraphs.
  description: string[];
  stack: string[];
  image?: { src: string; alt: string };
  // A short screen recording, played over the image on hover.
  video?: string;
  repo?: string;
  live?: string;
}

export const projects: Project[] = [
  {
    title: "Mfukoni",
    category: "Web Apps",
    description: [
      "Built a net-pay calculator for Kenya that shows its working. You enter a monthly salary and it takes off PAYE, NSSF, SHIF and the Housing Levy, lays the sum out in five steps, and cites each rate to the Act, regulation or notice that sets it. It allows for pension contributions, mortgage interest and insurance relief up to the limits in the Income Tax Act, and it runs backwards too: give it a take-home figure and it finds the gross salary that pays it.",
      "Every rate lives in one file with the date it was read, the sums are done in whole cents, and nothing you type leaves the browser. A weekly job re-reads the Kenya Revenue Authority and NSSF pages and opens an issue if either has changed, and the page warns its reader once the rates are more than 120 days old. 34 tests run in CI, among them salaries worked out by hand.",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vitest"],
    image: {
      src: "/images/projects/mfukoni.webp",
      alt: "The Mfukoni calculator showing a take-home pay of 70,441.65 shillings from a gross salary of 100,000, with a bar dividing the salary between take-home, PAYE, NSSF and SHIF",
    },
    repo: "https://github.com/dr-justo/mfukoni",
    live: "https://mfukoni-delta.vercel.app",
  },
  {
    title: "Hubbub",
    category: "Web Apps",
    featured: true,
    description: [
      "Built a drum machine that runs in a browser tab, with no recordings in it. Its eight voices are synthesised with the Web Audio API at the moment they are struck: the kick is a sine wave falling in pitch, the snare a short tone under filtered noise, the clap three bursts a few milliseconds apart. You click or drag across sixteen steps to write a pattern, set the tempo and swing, and watch it turn on a wheel that is drawn from the audio clock.",
      "A timer only wakes a scheduler, which books each step 120 milliseconds ahead at an exact time on the audio clock, so the beat does not drift. A whole pattern packs into 36 bytes and travels in the link, and Save WAV renders two bars through the same voices offline. The grid works from the keyboard and reads to a screen reader, and 22 tests check the pattern encoding, the clock arithmetic and the WAV writer in CI.",
    ],
    stack: [
      "Next.js",
      "React",
      "Web Audio API",
      "Canvas",
      "TypeScript",
      "Tailwind CSS",
      "Vitest",
    ],
    image: {
      src: "/images/projects/hubbub.webp",
      alt: "The Hubbub drum machine playing, with a grid of coloured steps beside a dark wheel that has a ring for each voice",
    },
    video: "/videos/projects/hubbub.mp4",
    repo: "https://github.com/dr-justo/hubbub",
    live: "https://hubbub-seven.vercel.app",
  },
  {
    title: "Njia",
    category: "Web Apps",
    description: [
      "Built a map of Nairobi by route number. OpenStreetMap's volunteers have drawn 136 numbered matatu and bus routes around the city along 926 km of road, and Njia puts all of them on one dark map, brighter where more routes share a road. You can find a route by its number, see what leaves a terminus, or point at any road to see what runs along it. The page also says what the data does not know: which lines have gaps, how few have stops, and that it is not a timetable.",
      "A build script reads 267 numbered route relations from the Overpass API, cuts them into the 2,943 stretches of road they share, counts the route numbers on each, and renders the hillshaded relief itself. The map is one image under one canvas, with no map library: five prebuilt paths drawn through a transform, and hit testing by bounding box and then by segment. Every figure in the text is computed from the data, and 24 tests check the routes, the map file and the citations in CI.",
    ],
    stack: [
      "Next.js",
      "React",
      "Canvas",
      "TypeScript",
      "Tailwind CSS",
      "Vitest",
    ],
    image: {
      src: "/images/projects/njia.webp",
      alt: "The Njia home page, with a dark map of the roads around Nairobi drawn brighter where more routes share them",
    },
    repo: "https://github.com/dr-justo/njia",
    live: "https://njia-omega.vercel.app",
  },
  {
    title: "Railhead",
    category: "Web Apps",
    description: [
      "Built a scroll story of the Uganda Railway, laid from Mombasa to Lake Victoria between 1896 and 1901. Eleven chapters run beside a relief map, and as you read, the railhead moves up the line: a counter gives the mile it has reached and a profile shows the height it has climbed. Every date and figure is quoted from one of 37 numbered sources, most of them written at the time, and where two sources disagree the page gives both.",
      "A build script joins three OpenStreetMap relations into one 929 km line, reads the height of the ground every half kilometre from open elevation tiles, and renders the hillshaded relief itself. The map is one image under one canvas, with no map library, and the mile counter is anchored at the thirteen stations whose mileage is on record instead of converting kilometres. 23 tests check the line, the chapters and the citations in CI.",
    ],
    stack: [
      "Next.js",
      "React",
      "Canvas",
      "TypeScript",
      "Tailwind CSS",
      "Vitest",
    ],
    image: {
      src: "/images/projects/railhead.webp",
      alt: "The Railhead home page, with a relief map of Kenya and the railway dotted from Mombasa to Lake Victoria",
    },
    repo: "https://github.com/dr-justo/railhead",
    live: "https://railhead-fawn.vercel.app",
  },
  {
    title: "Kete",
    category: "Web Apps",
    description: [
      "Built Bao, the four-row mancala of the Swahili coast, to play in a browser against the computer: the full game with its seeds in hand and its house, the simpler game beginners learn on, seven lessons that each ask for a move, and a 1994 Zanzibar championship game to step through. The rules engine is one file with no dependencies, and I checked it by replaying that championship game: all 52 recorded moves have to be legal.",
      "The opponent is a negamax search with alpha-beta pruning at three depths, and the same position always gets the same move. The board is 32 buttons in a grid, so it works from the keyboard and reads out to a screen reader, and every move is played out one seed at a time from the steps the engine returns. Every fact about the game carries a numbered source, and 46 tests run in CI.",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vitest"],
    image: {
      src: "/images/projects/kete.webp",
      alt: "The Kete home page, with a carved wooden Bao board part of the way through a game",
    },
    repo: "https://github.com/dr-justo/kete",
    live: "https://kete-nine.vercel.app",
  },
  {
    title: "Mwinuko Roasters",
    category: "Web Apps",
    description: [
      "Built a brand site for a Kenyan coffee roaster that does not exist: three coffees told by the height they grow at, followed from the cherry to the cup in four full-screen chapters that stack as you scroll, with no scroll library. The roaster and its photographs are made up and the site says so. Every statement about how the coffee is grown, washed, dried, graded, roasted and brewed carries a numbered source.",
      "The roast is a curve you can drag: one function gives the bean temperature, and the roast level and four taste bars follow from the minute the beans are dropped. Underneath, the chart is a range input, so it works from the keyboard. The bag lives in the browser with no state library, the coffee bags are drawn in code as SVG, and 34 tests run in CI.",
    ],
    stack: ["Next.js", "React", "SVG", "TypeScript", "Tailwind CSS", "Vitest"],
    image: {
      src: "/images/projects/mwinuko-roasters.webp",
      alt: "The Mwinuko Roasters home page, with coffee bushes on a misty hillside at sunrise behind the title",
    },
    repo: "https://github.com/dr-justo/mwinuko-roasters",
    live: "https://mwinuko-roasters.vercel.app",
  },
  {
    title: "Leso",
    category: "Web Apps",
    description: [
      "Built a studio for designing a kanga, the printed cloth of the East African coast: choose from eight borders, six centres, ten colourways and twenty Swahili sayings, or type your own. Nothing on the cloth is a picture. Every pattern is drawn in code as SVG.",
      "Each design is a short code in the address, so every cloth has its own link, the Back button undoes a choice, and the same code draws the same cloth on the server and in the browser. Designs download as a 3200 by 2240 PNG, and 37 tests check the codes, the patterns and the colour contrast in CI.",
    ],
    stack: ["Next.js", "React", "SVG", "TypeScript", "Tailwind CSS", "Vitest"],
    image: {
      src: "/images/projects/leso.webp",
      alt: "The Leso home page, with a pink and green kanga behind the title",
    },
    repo: "https://github.com/dr-justo/leso",
    live: "https://leso-alpha.vercel.app",
  },
  {
    title: "Kirinyaga",
    category: "Web Apps",
    description: [
      "Built a field guide to Mount Kenya where scrolling walks three real routes to Point Lenana across a 3D model of the mountain, with the altitude, the vegetation belt and an elevation profile keeping pace. A custom shader draws the terrain from open elevation data, and the routes come from OpenStreetMap.",
      "Packed the elevation grid from 2 MB down to 460 KB, corrected its altitudes to the surveyed figure at every stop, and gave every figure on the page a numbered source. 73 tests check the maths and the generated data in CI, and visitors without WebGL get a still contour map instead.",
    ],
    stack: [
      "Next.js",
      "three.js",
      "WebGL",
      "TypeScript",
      "Tailwind CSS",
      "Vitest",
    ],
    image: {
      src: "/images/projects/kirinyaga.webp",
      alt: "The Kirinyaga home page, with Mount Kenya drawn in relief behind the title",
    },
    repo: "https://github.com/dr-justo/kirinyaga",
    live: "https://kirinyaga-dun.vercel.app",
  },
  {
    title: "FORM.",
    category: "Web Apps",
    description: [
      "Built a showcase store with a real checkout and treated it like production: the server rebuilds every cart from its own catalogue, order creation is idempotent so a retry never places a second order, and webhooks are verified with a timestamped HMAC signature.",
      "Shoppers order with one WhatsApp number instead of an address form and card details, pay by M-Pesa inside PickSpot, and the shop is paid only once they confirm delivery. The order tables are closed to the browser, each phone number is rate limited, and 31 unit tests run in a five-step CI pipeline.",
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "Zod"],
    image: {
      src: "/images/projects/form.webp",
      alt: "The FORM. storefront home page",
    },
    video: "/videos/projects/form.mp4",
    repo: "https://github.com/jnicolao/form",
    live: "https://form-essentials.vercel.app",
  },
  {
    title: "Murmur",
    category: "AI & Data",
    featured: true,
    description: [
      "Built a voice journal that listens, understands and answers out loud in about 1.8 seconds, running entirely on the user's own machine with no cloud, no account and no API key.",
      "Won back most of a second of reply time by measuring where it went, and built a crisis check that caught every one of 20 test cases, with no false alarm on 22 ordinary ones, before a single word of reply is generated.",
    ],
    stack: ["Next.js", "FastAPI", "Whisper", "Qwen3", "Kokoro", "PostgreSQL"],
    image: {
      src: "/images/projects/murmur.webp",
      alt: "The Murmur journal screen with its talk button",
    },
    repo: "https://github.com/jnicolao/murmur",
    live: "https://murmur-journal.vercel.app",
  },
  {
    title: "droidconKE",
    category: "Open Source",
    featured: true,
    description: [
      "Organizer and Engineer at droidcon Kenya, Africa's largest mobile developer conference, with 230+ sessions delivered and 3,000+ attendees since 2018.",
      "Built the Beyond Stacks track page with its own schedule, made feedback require a rating, and fixed schedule counts that screen readers were announcing as bare digits.",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    image: {
      src: "/images/projects/droidcon.webp",
      alt: "The droidcon Kenya website home page",
    },
    video: "/videos/projects/droidcon.mp4",
    repo: "https://github.com/droidconKE/droidconKE2022Web",
    live: "https://droidcon.co.ke",
  },
  {
    title: "flutterconKE",
    category: "Open Source",
    description: [
      "Gave the official FlutterCon Kenya website its first automated tests: added Vitest, pinned the date and feedback logic, and wired it into CI between lint and build.",
      "Also built the Beyond Stacks track page with its own schedule and share card, and brought add-to-calendar, speaker materials and recordings to session pages.",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vitest"],
    image: {
      src: "/images/projects/fluttercon.webp",
      alt: "The FlutterCon Kenya website home page",
    },
    repo: "https://github.com/droidconKE/flutterconKE2024Web",
    live: "https://fluttercondev.ke",
  },
  {
    title: "Harmonizer",
    category: "AI & Data",
    description: [
      "Built an AI system that turns a plain product description into a US tariff code, its duty rate and the customs ruling behind it, searching 35,804 tariff rows and 22,349 past rulings on a single laptop with open models.",
      "Measured every stage on 1,000 held-out rulings and raised exact match at six digits from 15.9% to 43.4% before any language model was involved. A local Qwen3 model then added about six points on a 100-item dev split.",
    ],
    stack: ["Python", "pgvector", "Ollama", "Qwen3", "bge-m3"],
    image: {
      src: "/images/projects/harmonizer.webp",
      alt: "Harmonizer's command-line output classifying a water bottle",
    },
    repo: "https://github.com/jnicolao/harmonizer",
  },
  {
    title: "Clearway",
    category: "AI & Data",
    description: [
      "Built a generator for realistic shipping paperwork (invoices, packing lists, bills of lading) where the position of every field and every planted error is known exactly. No public test set like it existed, because real documents are confidential.",
      "Proved the labels instead of assuming them: tests confirm each box matches the ink to within one pixel, even through rotation and scan damage. 187 tests, all passing in CI.",
    ],
    stack: ["Python", "Pillow"],
    image: {
      src: "/images/projects/clearway.webp",
      alt: "A commercial invoice generated by Clearway",
    },
    repo: "https://github.com/jnicolao/clearway",
    live: "https://clearway-demo-tau.vercel.app",
  },
  {
    title: "Acacia Lane",
    category: "Web Apps",
    description: [
      "Built an online shop for Kenyan-made goods where checkout is a single field: a WhatsApp number. The address, the M-Pesa payment and the delivery are all handled through PickSpot.",
      "Customers watch their order move from paid to delivered on a page that updates by itself, and the shop keeps the right state even when an update is lost, repeated or arrives late.",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vitest"],
    image: {
      src: "/images/projects/acacia-lane.webp",
      alt: "The Acacia Lane shop front page",
    },
    repo: "https://github.com/jnicolao/acacia-lane",
    live: "https://acacia-lane.vercel.app",
  },
  {
    title: "Support Ticket Tracker",
    category: "Web Apps",
    description: [
      "Built a complete support ticket system: an Express and PostgreSQL API with a Next.js interface for creating, triaging and filtering tickets.",
      "Proven by 28 integration tests that run against a real PostgreSQL database rather than mocks, on every pull request. Each update is a single database statement, so two people changing the same ticket cannot race each other.",
    ],
    stack: ["Express", "PostgreSQL", "Next.js", "TypeScript", "Zod", "Vitest"],
    image: {
      src: "/images/projects/support-ticket-tracker.webp",
      alt: "The ticket list with its status filters",
    },
    repo: "https://github.com/jnicolao/support-ticket-tracker",
  },
  {
    title: "FarmLens",
    category: "Web Apps",
    description: [
      "Built a farm dashboard that turns one drone or satellite photo into a full report for smallholder farmers and agronomists: tree and canopy analysis, a seven-day forecast and agronomic recommendations.",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    image: {
      src: "/images/projects/farmlens.webp",
      alt: "The FarmLens dashboard before a farm image is uploaded",
    },
    repo: "https://github.com/jnicolao/farmlens",
  },
  {
    title: "Task Manager",
    category: "Web Apps",
    description: [
      "Built a task manager with time tracking and productivity analytics that works out completion rates, most productive hours and weekly trends entirely in the browser, with no server behind it.",
    ],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    image: {
      src: "/images/projects/task-manager.webp",
      alt: "The Task Manager task list",
    },
    repo: "https://github.com/jnicolao/task-manager",
    live: "https://task-manager-neon-kappa.vercel.app",
  },
  {
    title: "Water AI",
    category: "Web Apps",
    description: [
      "Designed and built a dashboard concept for water authorities, with quality readings, a locations map and prediction views, running on sample data.",
    ],
    stack: ["React", "TypeScript", "Recharts", "Framer Motion"],
    image: {
      src: "/images/projects/water-ai.webp",
      alt: "The Water AI dashboard",
    },
    repo: "https://github.com/jnicolao/water-ai",
    live: "https://water-ai.vercel.app",
  },
  {
    title: "Nanoshine Cleaning",
    category: "Client Work",
    description: [
      "Built and launched the company website for Nanoshine Cleaning, an eco-friendly cleaning service in Kenya, with service pages, online booking and a contact form that reaches the team by email.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Nodemailer"],
    image: {
      src: "/images/projects/nanoshine.webp",
      alt: "The Nanoshine Cleaning website home page",
    },
    live: "https://nanoshine.vercel.app",
  },
  {
    title: "Wakil Security",
    category: "Client Work",
    description: [
      "Built the marketing site for Wakil Security, a personal-safety service where holding a button in the app summons a trained guard. It explains how the service works, the family and corporate plans, and takes waitlist sign-ups.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Nodemailer"],
    image: {
      src: "/images/projects/wakil-security.webp",
      alt: "The Wakil Security website home page",
    },
    live: "https://wakil-security.vercel.app",
  },
  {
    title: "Breezelectro",
    category: "Client Work",
    description: [
      "Built a storefront for a Nairobi TV retailer with a quick TV finder, category browsing, and filters by brand, screen size, resolution, panel type and price.",
    ],
    stack: ["React", "TypeScript"],
    image: {
      src: "/images/projects/breezelectro.webp",
      alt: "The Breezelectro storefront home page",
    },
    live: "https://breezelectro.vercel.app",
  },
];
