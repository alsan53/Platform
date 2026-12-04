import type { Event } from "@/types/event";

/**
 * YUEVENT mock catalog.
 * Structure matches the `Event` interface 1:1 and is used as the offline
 * fallback when the event API is unavailable.
 */
export const MOCK_EVENTS: readonly Event[] = [
  {
    id: "evt-001",
    slug: "tech-in-asia-conference-2026",
    title: "Tech in Asia Conference 2026",
    tagline: "Southeast Asia's biggest startup & technology conference.",
    category: "technology",
    description:
      "Two days of insights from unicorn founders, tier-1 investors, and the region's leading AI product builders.",
    fullDescription: [
      "Tech in Asia Conference returns to Jakarta with its most ambitious format yet: 200+ speakers, 8 themed stages, and thousands of founders, operators, and investors from across Southeast Asia. The 2026 edition spotlights the AI-native startup wave, regional cloud infrastructure, and a maturing creator economy.",
      "Beyond keynotes and panels, expect AI-powered startup matchmaking, a 150-booth technology expo floor, and closed investor–founder sessions. All attendees receive session recordings plus a 12-month digital networking directory.",
    ],
    startDate: "2026-10-14T09:00:00+07:00",
    endDate: "2026-10-15T18:00:00+07:00",
    timeLabel: "09:00 – 18:00 WIB",
    venue: "ICE Convention Centre, BSD City",
    city: "Tangerang",
    country: "Indonesia",
    priceLabel: "Rp 1,850,000",
    imageUrl:
      "/images/events/tech-in-asia.jpg",
    imageAlt: "Conference audience under dramatic stage lighting",
    websiteUrl: "https://www.techinasia.com/conference",
    organizer: "Tech in Asia",
    tags: ["Startups", "AI", "Venture Capital", "Networking"],
    speakers: [
      {
        name: "Laras Widyatmoko",
        role: "General Partner",
      },
      {
        name: "Bimo Ardiansyah",
        role: "Co-founder & CEO",
      },
      {
        name: "Mei Tanaka",
        role: "VP of Engineering",
      },
    ],
    schedule: [
      {
        time: "08:00",
        title: "Registration & Welcome Coffee",
        description: "Badge pickup and early access to the expo floor.",
      },
      {
        time: "09:30",
        title: "Opening Keynote: The AI-Native Decade",
        description: "The big picture of Asian technology, 2026–2036.",
      },
      {
        time: "11:00",
        title: "Panel: Series A Fundraising in the Efficiency Era",
        description: "Six top VCs dissect the metrics that actually count.",
      },
      {
        time: "14:00",
        title: "Workshop: Building AI Agents for Local Markets",
        description: "Hands-on session — bring your laptop and API keys.",
      },
      { time: "17:00", title: "Sunset Networking on the Rooftop" },
    ],
    featured: true,
  },
  {
    id: "evt-002",
    slug: "djakarta-warehouse-project-2026",
    title: "Djakarta Warehouse Project 2026",
    tagline: "Three nights. Five stages. Southeast Asia's biggest EDM festival.",
    category: "music",
    description:
      "DWP closes the year with world-class visual production, 80+ international DJs, and 45,000 fans per night.",
    fullDescription: [
      "Djakarta Warehouse Project has evolved from a warehouse party into a Southeast Asian dance-music institution. The 2026 edition features a 40-meter main stage wrapped in 360° LED panels, immersive sound design, and drone choreography synchronized to every drop.",
      "Each festival night carries its own character: an opening night of big room and festival anthems, a second night diving deep into techno and house, and a closing marathon from progressive trance all the way to sunrise.",
    ],
    startDate: "2026-12-11T18:00:00+07:00",
    endDate: "2026-12-13T23:59:00+07:00",
    timeLabel: "18:00 – late WIB",
    venue: "JIExpo Kemayoran",
    city: "Jakarta",
    country: "Indonesia",
    priceLabel: "Rp 2,400,000",
    imageUrl:
      "/images/events/djakarta-warehouse.jpg",
    imageAlt: "Vibrant nightclub lighting with energetic motion blur",
    websiteUrl: "https://dwpfest.com",
    organizer: "Ismaya Live",
    tags: ["EDM", "Festival", "Nightlife", "Dance"],
    speakers: [
      {
        name: "Voltage Brothers",
        role: "Headliner · Big Room",
      },
      {
        name: "Nadia Vega",
        role: "Headliner · Techno",
      },
      {
        name: "KYRO",
        role: "Closing Set · Progressive",
      },
    ],
    schedule: [
      { time: "18:00", title: "Gates Open — Warm-up Sets" },
      { time: "20:00", title: "Garuda Stage: Curated Local Lineup" },
      { time: "22:00", title: "Main Stage Headliner + Drone Show" },
      { time: "00:30", title: "Afterhours: Warehouse Stage till sunrise" },
    ],
    featured: false,
  },
  {
    id: "evt-003",
    slug: "nvidia-gtc-2027",
    title: "NVIDIA GTC 2027",
    tagline: "The most influential AI conference on the planet.",
    category: "technology",
    description:
      "Thousands of researchers, engineers, and creators gather to witness the future of accelerated computing first-hand.",
    fullDescription: [
      "GTC is where industry-shifting AI announcements are born. For four days in San Jose, deep technical sessions cover frontier model training, planet-scale inference, humanoid robotics, and city-level digital twin simulation.",
      "Full-access tickets include 900+ sessions, certified DLI training, and an expo floor where startups and cloud giants unveil their latest AI stacks. The keynote is streamed free for remote attendees worldwide.",
    ],
    startDate: "2027-03-16T08:00:00-07:00",
    endDate: "2027-03-19T18:00:00-07:00",
    timeLabel: "08:00 – 18:00 PT",
    venue: "San Jose McEnery Convention Center",
    city: "San Jose",
    country: "United States",
    priceLabel: "$1,199",
    imageUrl:
      "/images/events/nvidia-gtc.jpg",
    imageAlt: "Audience silhouettes watching a live event with vibrant stage lights",
    websiteUrl: "https://www.nvidia.com/gtc/",
    organizer: "NVIDIA",
    tags: ["AI", "GPU", "Deep Learning", "Robotics"],
    speakers: [
      {
        name: "Dr. Elena Vasquez",
        role: "Director of AI Research",
      },
      {
        name: "Rajesh Menon",
        role: "Distinguished Engineer",
      },
      {
        name: "Sarah Lin",
        role: "VP of Accelerated Computing",
      },
    ],
    schedule: [
      { time: "08:00", title: "DLI Workshop: LLM Inference Optimization" },
      { time: "10:00", title: "Main Keynote at the SAP Center" },
      { time: "13:00", title: "Deep Dive: Robotics & Embodied AI" },
      { time: "16:00", title: "Research Poster Session + Expo Hall" },
    ],
    featured: false,
  },
  {
    id: "evt-004",
    slug: "gamescom-2026",
    title: "gamescom 2026",
    tagline: "The world's biggest gaming show, live from Cologne.",
    category: "gaming",
    description:
      "AAA world premieres, a 500-studio indie zone, esports arenas, and a cosplay village in one city built for gamers.",
    fullDescription: [
      "gamescom turns Cologne into the capital of gaming every August. The 2026 edition brings an Opening Night Live with exclusive world premieres, 11 exhibition halls, and a retro area where the first gaming generation meets the newest speedrunners.",
      "Visitors can play unreleased game demos, meet developers in the indie arena, watch international esports tournament finals, and attend the devcom conference for the business side of game development.",
    ],
    startDate: "2026-08-26T10:00:00+02:00",
    endDate: "2026-08-30T20:00:00+02:00",
    timeLabel: "10:00 – 20:00 CEST",
    venue: "Kolnmesse Exhibition Centre",
    city: "Cologne",
    country: "Germany",
    priceLabel: "€29.50",
    imageUrl:
      "/images/events/gamescom.jpg",
    imageAlt: "Gamers competing in a neon-lit cyber arena",
    websiteUrl: "https://www.gamescom.global",
    organizer: "Koelnmesse",
    tags: ["AAA", "Indie", "Esports", "Cosplay"],
    speakers: [
      {
        name: "Lukas Brandt",
        role: "Game Director",
      },
      {
        name: "Yuki Hamada",
        role: "Executive Producer",
      },
      {
        name: "Marta Kowalska",
        role: "Esports Commissioner",
      },
    ],
    schedule: [
      { time: "10:00", title: "Doors Open — Halls 1–11" },
      { time: "12:00", title: "Indie Arena Showcase: 30 curated demos" },
      { time: "15:00", title: "Esports Finals: Continental Championship" },
      { time: "20:00", title: "Opening Night Live — World Premieres" },
    ],
    featured: false,
  },
  {
    id: "evt-005",
    slug: "tomorrowland-2027",
    title: "Tomorrowland 2027",
    tagline: "The world's most iconic electronic fairytale returns to Boom.",
    category: "music",
    description:
      "Two magical weekends with 16 themed stages, 600+ artists, and unrivaled artistic production.",
    fullDescription: [
      "Tomorrowland is more than a festival — it is a fantasy world rebuilt every year in the small town of Boom, Belgium. The 2027 theme introduces a new mythology with a main stage floating above the lake, complete with waterfalls and programmed fireworks.",
      "From techno at Core to electronic symphonies in the Garden of Madness, every corner tells a different story. Global Journey packages bundle flights, hotels, and official shuttles from hundreds of cities worldwide.",
    ],
    startDate: "2027-07-16T12:00:00+02:00",
    endDate: "2027-07-18T23:59:00+02:00",
    timeLabel: "12:00 – 01:00 CEST",
    venue: "De Schorre Recreation Park",
    city: "Boom",
    country: "Belgium",
    priceLabel: "€310",
    imageUrl:
      "/images/events/tomorrowland.jpg",
    imageAlt: "Colorful nighttime concert with a lively crowd and stage lights",
    websiteUrl: "https://www.tomorrowland.com",
    organizer: "Tomorrowland BV",
    tags: ["EDM", "Fantasy", "Camping", "Global Journey"],
    speakers: [
      {
        name: "Aurora Syndicate",
        role: "Mainstage Headliner",
      },
      {
        name: "DJ Pulsar",
        role: "Techno Set",
      },
      {
        name: "The Midnight Collective",
        role: "Live Electronic Orchestra",
      },
    ],
    schedule: [
      { time: "12:00", title: "Gates Open — The Gathering Begins" },
      { time: "15:00", title: "All 16 Stages Running" },
      { time: "21:00", title: "Mainstage: Headliner + Fireworks" },
      { time: "23:00", title: "Night Sessions at Freedom & Core" },
    ],
    featured: false,
  },
  {
    id: "evt-006",
    slug: "echelon-asia-summit-2026",
    title: "Echelon Asia Summit 2026",
    tagline: "Where the Asia-Pacific startup ecosystem converges in Singapore.",
    category: "business",
    description:
      "A two-day summit connecting 5,000 founders, operators, and investors with one goal: the next deal.",
    fullDescription: [
      "Echelon by e27 is the main gateway into the Asia-Pacific ecosystem. Startup Alley showcases 300 curated startups while the TOP100 competition puts hand-picked finalists in front of hundreds of active investors writing checks on the spot.",
      "Conference tracks cover growth playbooks for emerging markets, cross-border fintech regulation, and regional expansion strategy. Data-driven matchmaking ensures every networking meeting is relevant to your business stage.",
    ],
    startDate: "2026-11-18T09:00:00+08:00",
    endDate: "2026-11-19T18:00:00+08:00",
    timeLabel: "09:00 – 18:00 SGT",
    venue: "Singapore EXPO",
    city: "Singapore",
    country: "Singapore",
    priceLabel: "SGD 599",
    imageUrl:
      "/images/events/echelon.jpg",
    imageAlt: "A large audience listening to a speaker at a business conference",
    websiteUrl: "https://e27.co/echelon/",
    organizer: "e27",
    tags: ["Startups", "Investors", "Fintech", "APAC"],
    speakers: [
      {
        name: "Grace Lim",
        role: "General Partner",
      },
      {
        name: "Aditya Rahman",
        role: "Founder & CEO",
      },
      {
        name: "Daniel Ong",
        role: "Partner",
      },
    ],
    schedule: [
      { time: "09:00", title: "Opening: State of Asia Tech" },
      { time: "11:00", title: "TOP100 Startup Pitch — The Finals" },
      { time: "14:00", title: "Investor Speed-Dating (AI-curated)" },
      { time: "16:30", title: "Fireside: Scaling Across ASEAN Borders" },
    ],
    featured: false,
  },
  {
    id: "evt-007",
    slug: "config-2027",
    title: "Config 2027",
    tagline: "The design conference for everyone building digital products.",
    category: "design",
    description:
      "Figma gathers designers, engineers, and product builders for two days on the future of digital craft.",
    fullDescription: [
      "Config is home to the global product design community. The 2027 edition at Moscone Center tackles enterprise-scale design systems, AI as a co-designer, and the blurring line between design and code — with feature launches always the headline surprise.",
      "Beyond mainstage talks there are intensive workshops, regional community meetups (including Southeast Asia), and a Maker Space where attendees prototype side by side with the product team.",
    ],
    startDate: "2027-05-06T09:00:00-07:00",
    endDate: "2027-05-07T18:00:00-07:00",
    timeLabel: "09:00 – 18:00 PT",
    venue: "Moscone Center",
    city: "San Francisco",
    country: "United States",
    priceLabel: "$599",
    imageUrl:
      "/images/events/config.jpg",
    imageAlt: "Colorful abstract figures casting dynamic shadows on a wall",
    websiteUrl: "https://config.figma.com",
    organizer: "Figma",
    tags: ["Product Design", "Design Systems", "Prototyping", "AI"],
    speakers: [
      {
        name: "June Park",
        role: "Design Systems Lead",
      },
      {
        name: "Theo Martin",
        role: "Principal Designer",
      },
      {
        name: "Aisha Bello",
        role: "Head of Product Design",
      },
    ],
    schedule: [
      { time: "09:00", title: "Opening Keynote — New Feature Reveals" },
      { time: "11:30", title: "Talk: A Design System for 400 Engineers" },
      { time: "14:00", title: "Workshop: AI-Assisted Prototyping" },
      { time: "17:00", title: "Community Meetup: SEA Designers" },
    ],
    featured: false,
  },
  {
    id: "evt-008",
    slug: "tokyo-game-show-2026",
    title: "Tokyo Game Show 2026",
    tagline: "The biggest showcase of the Japanese and Asian gaming industry.",
    category: "gaming",
    description:
      "Four days of exclusive demos, new JRPG announcements, and Japanese gaming culture in its purest form.",
    fullDescription: [
      "Tokyo Game Show is a required pilgrimage for fans of Asian gaming. Legendary Japanese publishers bring demos playable only at Makuhari Messe, while the indie and doujin areas showcase the wildest creativity of the independent dev scene.",
      "The first two days are dedicated to industry and press, followed by two packed public days. Esports stages, the latest VR zones, and exclusive merchandise complete the experience.",
    ],
    startDate: "2026-09-24T10:00:00+09:00",
    endDate: "2026-09-27T17:00:00+09:00",
    timeLabel: "10:00 – 17:00 JST",
    venue: "Makuhari Messe",
    city: "Chiba",
    country: "Japan",
    priceLabel: "¥3,000",
    imageUrl:
      "/images/events/tokyo-game-show.jpg",
    imageAlt: "Focused gamers competing in a high-tech arena",
    websiteUrl: "https://tgs.cesa.or.jp/",
    organizer: "CESA",
    tags: ["JRPG", "Console", "VR", "Indie Japan"],
    speakers: [
      {
        name: "Kenji Sato",
        role: "Executive Producer",
      },
      {
        name: "Haruka Mori",
        role: "Creative Director",
      },
      {
        name: "Razen",
        role: "Pro Player · Fighting Games",
      },
    ],
    schedule: [
      { time: "10:00", title: "Public Day — Exclusive Demos Open" },
      { time: "12:00", title: "Stage: World Premiere JRPG Trailer" },
      { time: "14:00", title: "Fighting Game Tournament — Grand Final" },
      { time: "16:00", title: "Developer Meet & Greet Sessions" },
    ],
    featured: false,
  },
  {
    id: "evt-009",
    slug: "soundrenaline-2026",
    title: "Soundrenaline 2026",
    tagline: "Indonesia's legendary music festival, now on a Bali clifftop.",
    category: "music",
    description:
      "Two days of rock, pop, and electronica at GWK with an Indian Ocean sunset as the ultimate backdrop.",
    fullDescription: [
      "After more than two decades as the barometer of Indonesian music, Soundrenaline moves to its most dramatic stage yet: Garuda Wisnu Kencana, Bali. The 'sunset to midnight' format pairs afternoon acoustic sets, golden-hour rock anthems, and electronica until midnight.",
      "The 2026 lineup celebrates generations — from the bands that built the 2000s scene to new faces born on streaming platforms. Festival grounds add art installations, a vinyl market, and a curated Nusantara food village.",
    ],
    startDate: "2026-12-05T15:00:00+08:00",
    endDate: "2026-12-06T23:59:00+08:00",
    timeLabel: "15:00 – 24:00 WITA",
    venue: "GWK Cultural Park",
    city: "Bali",
    country: "Indonesia",
    priceLabel: "Rp 650,000",
    imageUrl:
      "/images/events/soundrenaline.jpg",
    imageAlt: "An energetic night concert with a vibrant crowd",
    websiteUrl: "https://soundrenaline.id",
    organizer: "Ravel Entertainment",
    tags: ["Rock", "Indie", "Sunset", "Culture"],
    speakers: [
      {
        name: "Serigala Senja",
        role: "Headliner · Alternative Rock",
      },
      {
        name: "Elektrika",
        role: "Electronic Live Act",
      },
      {
        name: "Bandung Syndicate",
        role: "Hip-hop Collective",
      },
    ],
    schedule: [
      { time: "15:00", title: "Gates Open — Afternoon Acoustics" },
      { time: "17:30", title: "Golden Hour Sets on the Sunset Stage" },
      { time: "19:30", title: "Main Stage Headliners" },
      { time: "22:00", title: "Electronic Until Midnight" },
    ],
    featured: false,
  },
  {
    id: "evt-010",
    slug: "google-io-2027",
    title: "Google I/O 2027",
    tagline: "Everything new from the Google ecosystem, straight from Shoreline.",
    category: "technology",
    description:
      "Android & AI keynotes, hands-on codelabs, and direct access to the engineers behind products used by billions.",
    fullDescription: [
      "Google I/O is the annual moment when the direction of Android, the web, and Google's AI is announced to the world. The 2027 edition focuses on on-device AI agents, a new era for Wear OS, and web tooling that keeps getting closer to native.",
      "On-site attendees get hardware sandboxes, product-team office hours, and an after-hours community concert. Every keynote and main session streams free online — including community watch parties across Indonesia.",
    ],
    startDate: "2027-05-18T10:00:00-07:00",
    endDate: "2027-05-19T17:00:00-07:00",
    timeLabel: "10:00 – 17:00 PT",
    venue: "Shoreline Amphitheatre",
    city: "Mountain View",
    country: "United States",
    priceLabel: "Free · Online",
    imageUrl:
      "/images/events/google-io.jpg",
    imageAlt: "A diverse audience engaged at an indoor tech event",
    websiteUrl: "https://io.google",
    organizer: "Google",
    tags: ["Android", "Web", "Gemini", "Codelabs"],
    speakers: [
      {
        name: "Priya Nair",
        role: "Director of Product",
      },
      {
        name: "Marcus Webb",
        role: "Engineering Lead",
      },
      {
        name: "Dewi Anggraini",
        role: "Developer Relations APAC",
      },
    ],
    schedule: [
      { time: "10:00", title: "Opening Keynote — Google & Gemini" },
      { time: "13:00", title: "Developer Keynote: What's New in Android" },
      { time: "15:00", title: "Codelab: Building On-Device Agents" },
      { time: "19:00", title: "After Hours & Community Concert" },
    ],
    featured: false,
  },
  {
    id: "evt-011",
    slug: "indonesia-business-forum-2027",
    title: "Indonesia Business Forum 2027",
    tagline: "The roadmap of Indonesia's digital economy toward 2030.",
    category: "business",
    description:
      "A national forum bringing policymakers, CEOs, and digital SMEs together at one strategic table.",
    fullDescription: [
      "The Indonesia Business Forum distills the national economic agenda: digital downstreaming, SME financing, supply-chain transformation, and investment opportunities in the new capital. Plenary sessions with policy leaders are paired with practical masterclasses for business operators.",
      "The deal room pairs curated investment projects with funding institutions, while a Digital Export Clinic helps SMEs break into ASEAN markets through cross-border e-commerce.",
    ],
    startDate: "2027-01-21T08:30:00+07:00",
    endDate: "2027-01-22T17:00:00+07:00",
    timeLabel: "08:30 – 17:00 WIB",
    venue: "Balai Kartini",
    city: "Jakarta",
    country: "Indonesia",
    priceLabel: "Rp 950,000",
    imageUrl:
      "/images/events/indonesia-business-forum.jpg",
    imageAlt: "A large auditorium gathering with a speaker at the lectern",
    websiteUrl: "https://kadin.id",
    organizer: "KADIN Indonesia",
    tags: ["Digital Economy", "SMEs", "Investment", "Policy"],
    speakers: [
      {
        name: "Prof. Hendra Kusuma",
        role: "Economist & Policy Researcher",
      },
      {
        name: "Ratna Dewi",
        role: "CEO",
      },
      {
        name: "Yusuf Hakim",
        role: "Chair, Digital Economy Committee",
      },
    ],
    schedule: [
      { time: "08:30", title: "Plenary: Digital Economy Outlook 2027" },
      { time: "10:30", title: "Masterclass: Financing Digital SMEs" },
      { time: "13:30", title: "Deal Room: Curated Investment Projects" },
      { time: "15:30", title: "ASEAN Digital Export Clinic" },
    ],
    featured: false,
  },
  {
    id: "evt-012",
    slug: "offf-barcelona-2027",
    title: "OFFF Barcelona 2027",
    tagline: "The creativity festival where design, motion, and technology collide.",
    category: "design",
    description:
      "Three days of pure inspiration: motion design, creative coding, and digital art from the world's boundary-pushers.",
    fullDescription: [
      "For two decades OFFF has been a sanctuary for creatives who refuse to be categorized. At Disseny Hub Barcelona, speakers from legendary motion studios to generative artists share the process, failures, and obsessions behind their work.",
      "The program includes live audiovisual performances, an interactive installation exhibition, and portfolio review sessions. The atmosphere is deliberately engineered like a global creative family reunion — warm, experimental, and endlessly collaborative.",
    ],
    startDate: "2027-04-22T09:30:00+02:00",
    endDate: "2027-04-24T21:00:00+02:00",
    timeLabel: "09:30 – 21:00 CEST",
    venue: "Disseny Hub Barcelona",
    city: "Barcelona",
    country: "Spain",
    priceLabel: "€449",
    imageUrl:
      "/images/events/offf.jpg",
    imageAlt: "Sculptural horse in an abstract art gallery with colorful backdrop",
    websiteUrl: "https://www.offf.barcelona",
    organizer: "OFFF Festival",
    tags: ["Motion", "Creative Coding", "Art", "Community"],
    speakers: [
      {
        name: "Studio Norr",
        role: "Interaction Design Duo",
      },
      {
        name: "Camille Roux",
        role: "Motion Artist",
      },
      {
        name: "Bram van Dijk",
        role: "Creative Technologist",
      },
    ],
    schedule: [
      { time: "09:30", title: "Morning Talks — Session 1" },
      { time: "12:00", title: "Live AV Performance in the Auditorium" },
      { time: "15:00", title: "Portfolio Review & Mentoring" },
      { time: "19:00", title: "OFFF Night: Generative Art Show" },
    ],
    featured: false,
  },
];