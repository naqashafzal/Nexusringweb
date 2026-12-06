export const KICKSTARTER_URL =
  "https://www.kickstarter.com/projects/naqash/nexus-ring-physical-switch-for-you?ref=5ricqa";

export const KICKSTARTER_CAMPAIGN = {
  title: "Nexus Ring: Less Scroll. More Life.",
  blurb:
    "You're not lazy — the system is designed to steal your focus. Drop the magnetic totem on your desk to lock in deep work, silence Shorts and feeds across PC, Mac, Linux & phone, and take your time back. Zero subscriptions.",
  creator: "Naqash Afzal Zakria",
  category: "Gadgets",
  location: "Lahore, Pakistan",
  fundingGoal: "US$ 10,000",
  durationDays: 48,
  estimatedDelivery: "July 2027",
  heroPoster: "/images/kickstarter/ks-less-scroll-more-life.jpg",
  freedomHero: "/images/kickstarter/ks-fight-for-freedom.jpg",
  deskPrototypeHero: "/images/kickstarter/ks-hero-poster.png",
} as const;

export interface KickstarterTier {
  id: string;
  name: string;
  shortName: string;
  price: string;
  priceNumber: number;
  regularPrice?: string;
  badge: string;
  limit: string;
  delivery: string;
  shipping: string;
  image: string;
  featured?: boolean;
  description: string;
  items: { label: string; qty: number }[];
}

export const KICKSTARTER_TIERS: KickstarterTier[] = [
  {
    id: "supporter",
    name: "Supporter — Break the Scroll",
    shortName: "Supporter",
    price: "$5",
    priceNumber: 5,
    badge: "Back the Mission",
    limit: "Unlimited",
    delivery: "Jan 2027",
    shipping: "Digital (no shipping)",
    image: "/images/kickstarter/ks-fight-for-freedom.jpg",
    description:
      "Support the Nexus Ring mission and help bring a subscription-free physical off-switch for distractions to life. Includes all behind-the-scenes updates and full access to the Kickstarter community.",
    items: [
      { label: "All backer updates & community access", qty: 1 },
    ],
  },
  {
    id: "maker-edition",
    name: "Maker Edition — Nexus & App",
    shortName: "Maker Edition",
    price: "$79",
    priceNumber: 79,
    badge: "Same Brain · Printed Body",
    limit: "Unlimited — stays all campaign",
    delivery: "Jul 2027",
    shipping: "Worldwide shipping (post-campaign survey)",
    image: "/images/kickstarter/ks-tier-maker-39.jpg",
    description:
      "The same Nexus brain in a 3D-printed body — assembled and ready to dock, not a DIY kit. Identical electronics, software, and all six focus features as the Founder Edition, with lifetime core access to the desktop (Windows, macOS, Linux) and Android & iOS companion apps and zero mandatory subscription fees. $79 flat, unlimited, and available for the whole campaign — the edition for everyone who needs the benefit most.",
    items: [
      { label: "Assembled 3D-printed Nexus Ring desk dock", qty: 1 },
      { label: "Magnetic totem", qty: 1 },
      { label: "USB-C cable", qty: 1 },
      { label: "Nexus Companion Apps (Desktop & Mobile — Lifetime Core)", qty: 1 },
    ],
  },
  {
    id: "early-bird",
    name: "Early Bird: Founder Edition — Nexus & App",
    shortName: "Early Bird",
    price: "$89",
    priceNumber: 89,
    regularPrice: "$199",
    badge: "First 10 Backers",
    limit: "Limited to the first 10 backers",
    delivery: "Jul 2027",
    shipping: "Worldwide shipping (post-campaign survey)",
    image: "/images/kickstarter/ks-tier-early-bird-89.jpg",
    description:
      "Kickstarter-only Early Bird price for the Founder Edition — limited to the first 10 backers. Get the complete, assembled CNC aluminium Nexus Ring physical switch & docking totem, numbered as a Founder unit, plus lifetime core access to the desktop (Windows, macOS, Linux) and Android & iOS companion software with zero recurring subscription fees. Choose between Day (Silver) or Night (Obsidian Black) finish in the post-campaign survey.",
    items: [
      { label: "CNC aluminium Nexus Ring desk dock (numbered Founder Edition)", qty: 1 },
      { label: "Magnetic totem", qty: 1 },
      { label: "USB-C cable", qty: 1 },
      { label: "Nexus Companion Apps (Desktop & Mobile — Lifetime Core)", qty: 1 },
    ],
  },
  {
    id: "kickstarter-special",
    name: "Kickstarter Special: Founder Edition — Nexus + Apps",
    shortName: "Kickstarter Special",
    price: "$109",
    priceNumber: 109,
    regularPrice: "$199",
    badge: "Featured",
    limit: "Limited to the next 100 backers",
    delivery: "Jul 2027",
    shipping: "Worldwide shipping (post-campaign survey)",
    image: "/images/kickstarter/ks-tier-special-109.jpg",
    featured: true,
    description:
      "Kickstarter-exclusive Founder Edition price (limited to the next 100 backers after the Early Bird wave). One complete, assembled CNC aluminium Nexus Ring physical switch and magnetic docking totem, numbered as a Founder unit, ready to dock and take back control of your workday right out of the box. Includes lifetime core access to the desktop (Windows, macOS, Linux) and Android & iOS companion apps with zero mandatory subscription fees. Choose between Day (Silver) or Night (Obsidian Black) finish in the post-campaign survey.",
    items: [
      { label: "CNC aluminium Nexus Ring desk dock (numbered Founder Edition)", qty: 1 },
      { label: "Magnetic totem", qty: 1 },
      { label: "USB-C cable", qty: 1 },
      { label: "Nexus Companion Apps (Desktop & Mobile — Lifetime Core)", qty: 1 },
    ],
  },
  {
    id: "founder",
    name: "Founder Edition — Nexus & App",
    shortName: "Founder Edition",
    price: "$199",
    priceNumber: 199,
    badge: "Numbered Founder Edition",
    limit: "Founder price after the first 110 (10 Early Bird + 100 Kickstarter Special)",
    delivery: "Jul 2027",
    shipping: "Worldwide shipping (post-campaign survey)",
    image: "/images/kickstarter/ks-tier-duo-199.jpg",
    description:
      "The Founder Edition at its standing campaign price, once the Early Bird (first 10 at $89) and Kickstarter Special (next 100 at $109) waves are gone. One complete, assembled CNC aluminium Nexus Ring physical switch and magnetic docking totem, numbered as a Founder unit. Includes lifetime core access to the desktop (Windows, macOS, Linux) and Android & iOS companion apps with zero mandatory subscription fees. Choose between Day (Silver) or Night (Obsidian Black) finish in the post-campaign survey.",
    items: [
      { label: "CNC aluminium Nexus Ring desk dock (numbered Founder Edition)", qty: 1 },
      { label: "Magnetic totem", qty: 1 },
      { label: "USB-C cable", qty: 1 },
      { label: "Nexus Companion Apps (Desktop & Mobile — Lifetime Core)", qty: 1 },
    ],
  },
];

export const KICKSTARTER_FINISHES = [
  {
    id: "night",
    name: "Night (Obsidian Black)",
    color: "#0D1016",
    accent: "#D83A50",
    desc: "Durable metal-body desk enclosure in deep Obsidian Black with a high-contrast ambient LED ring and matching magnetic totem. Selectable in the post-campaign survey.",
  },
  {
    id: "day",
    name: "Day (Silver)",
    color: "#D8DCE3",
    accent: "#F0B35A",
    desc: "Clean brushed Silver metal-body enclosure designed for bright studio and minimalist desks, with warm ambient ring feedback. Selectable in the post-campaign survey.",
  },
] as const;

export const KICKSTARTER_MODES = [
  {
    name: "Deep Work",
    color: "#D83A50",
    summary:
      "Lock in for writing, studying, coding, or building — while Shorts, feeds, and noise disappear.",
  },
  {
    name: "Creative",
    color: "#A855F7",
    summary:
      "Design, edit, write, or make music in flow with your creative tools ready the moment you dock.",
  },
  {
    name: "Meeting",
    color: "#38BDF8",
    summary:
      "Show up present on every call — your call tools open and distracting notifications go quiet.",
  },
  {
    name: "Break",
    color: "#F0B35A",
    summary: "Step away with zero guilt. Rest that actually feels like rest.",
  },
] as const;

export const KICKSTARTER_TOOL_GROUPS = [
  {
    title: "Physical control",
    bullets: [
      "Magnetic totem and four physical mode positions: Deep Work, Creative, Meeting, and Break.",
      "Lift-to-undock control to end the focus configuration.",
      "USB-C connection for power and communication; no dock battery to recharge.",
      "Mode lighting, audible feedback, and hardware connection status.",
      "A light language you can read across the room: Deep Work builds in a crimson flow, Creative breathes calm violet, Meeting holds a steady cyan \"On Air\" beacon, and Break glows warm amber. Parked in the centre, the totem is idle.",
    ],
  },
  {
    title: "A workspace for each kind of work",
    bullets: [
      "Configure apps to launch, apps to close, apps to keep available, and websites to open or restrict.",
      "Customize mode names and settings, with role presets for different workflows.",
      "Set supported desktop notification, volume, mute, wallpaper, theme, and visual-cleanliness controls by mode.",
      "Review affected apps during a docking transition and keep needed tools available.",
      "Meeting mode: 1-click join links for scheduled calls, pre-call readiness checks, and live action-item capture that lands straight in Deep Work.",
      "Screen-Share Privacy Shield hides private message previews automatically while you share your screen.",
    ],
  },
  {
    title: "Add friction where distraction begins",
    bullets: [
      "Soft, Strict, and Lockdown settings let you choose the strength of your focus rules.",
      "App restrictions, domain blocking, and optional network restrictions use supported OS permissions.",
      "Intent checks add a deliberate pause before eligible override requests; strict rules can reject software overrides.",
      "Mindful reminders and recorded interruption attempts help you notice when you drift.",
      "AI Intent Challenge: open a non-whitelisted app and Nexus asks why. Genuine reasons pass; dopamine excuses are rejected. Five excuses in a day enforce a hard focus boundary.",
      "Adaptive learning: pass legitimately for the same work tool 3+ times and Nexus offers to auto-whitelist it for that mode in one click.",
      "Commitment friction: lift the totem early with time or tasks remaining and Nexus warns you and asks for an intentional exit check — quitting takes a decision, not an impulse.",
    ],
  },
  {
    title: "Purposeful browsing",
    bullets: [
      "Hide supported YouTube homepage recommendations, Shorts surfaces, and related-video distractions.",
      "Keep direct videos and search accessible when your configured rules allow them.",
      "Reduce supported Reddit and X home-feed distractions without blocking every useful page.",
      "Synchronize browser rules with the desktop through the Intent Gateway extension.",
      "True Rest guard: infinite feeds stay paused even in Break mode, so a 10-minute break restores you instead of becoming a 45-minute scroll.",
      "Creative mode: a distraction-free tutorial player with timestamped notes, and a Consume-vs-Create Guard that nudges you back to your canvas after 20 minutes of browser research.",
    ],
  },
  {
    title: "Mobile companion (Android & iOS)",
    bullets: [
      "Pair your phone with the desktop over your local network.",
      "Follow the active desktop mode with an approved-app launcher and permission-based focus shield.",
      "Request Do Not Disturb during focus sessions and retain access to system settings and essential phone functions.",
      "Manage paired devices, reconnect sessions, and revoke a device from the desktop.",
      "VIP Priority Dispatch: genuine emergencies, VIP contacts, and 2FA codes break through the silence — everything else waits.",
    ],
  },
  {
    title: "Projects and daily planning",
    bullets: [
      "Organize work into projects and a task board with backlog, active, and completed tasks.",
      "Assign priorities, time estimates, mode associations, and Today or Tomorrow schedules.",
      "Break tasks into subtasks, search and filter the board, and see planned workload.",
      "Arrange work on a visual day timeline and review recorded time logs.",
    ],
  },
  {
    title: "Focus sprints",
    bullets: [
      "Choose 15, 25, 45, 60, or 90-minute sprints and anchor a session to a task.",
      "Pause, resume, complete, or cancel supported sprint sessions.",
      "See your mode, shield status, and countdown in the floating status display.",
      "Park distracting thoughts in the sprint scratchpad; track consistency with XP, levels, and streaks.",
      "Deep Work opens with a First-90-Seconds Micro-Step — one tiny starting action — and a Distraction Parking Lot (Ctrl+Shift+Space) where stray thoughts wait instead of pulling you away.",
    ],
  },
  {
    title: "Notes and knowledge",
    bullets: [
      "Write and preview Markdown notes in the built-in knowledge base.",
      "Turn checklist entries in notes into tasks on your board.",
      "See word and character counts and estimated reading time.",
      "Copy or export supported notes and session summaries in Markdown for your own records.",
    ],
  },
  {
    title: "Focus audio",
    bullets: [
      "Generate rain, brown-noise, drone, and binaural soundscapes locally.",
      "Choose a soundscape, adjust its volume, or mute it.",
      "Coordinate audio with your focus sprint without streaming an audio service.",
    ],
  },
  {
    title: "Breaks that actually rest you",
    bullets: [
      "Guided 4-4-4-4 box breathing to bring your nervous system down between sessions.",
      "20-20-20 eye relief reminders built into Break mode.",
      "A True Rest countdown that pulses the ring when it is time to return — and feeds stay paused the whole break.",
    ],
  },
  {
    title: "Session review and optional AI",
    bullets: [
      "Review recorded focus duration, interruptions, task time, project distribution, and session history.",
      "Every finished session ends with a Focus Session Debrief — Focus Quality Score, mode split, blocked attacks, completed targets, and an AI assessment — stored 100% locally in SQLite, with 1-click export to Obsidian or Markdown.",
      "Use daily debriefs and activity-derived indicators such as Flow Depth and Peak Focus Window to reflect on your sessions.",
      "Optional AI helps break down tasks, assess eligible intent requests, and summarize sessions.",
      "Choose Gemini, OpenAI, or a compatible local model endpoint. Cloud-provider charges and accounts are separate; analytics are activity summaries, not medical or cognitive measurements.",
    ],
  },
  {
    title: "Connections to your existing tools",
    bullets: [
      "Read supported Google Calendar events and upcoming Zoom meetings, find accessible Notion pages, and view assigned GitHub or Linear work after connecting the required accounts.",
      "Browse a configured local Obsidian vault and use supported focus-log automation.",
      "Configure optional Slack status, Spotify playback, or Home Assistant lighting actions around mode changes.",
      "Third-party features require the relevant credentials, permissions, services, and applicable account access.",
    ],
  },
  {
    title: "Local control and ownership",
    bullets: [
      "Keep core configuration, tasks, and session records on your device.",
      "Use the core focus experience without enabling cloud AI.",
      "Every reward tier (Maker Edition, Early Bird, Kickstarter Special, and Founder Edition) includes lifetime core app access without a mandatory Nexus subscription.",
      "Use diagnostics to inspect hardware, pairing, and policy status across Windows, macOS, Linux, Android, and iOS; browser filtering supports desktop Chromium browsers.",
    ],
  },
] as const;

export const KICKSTARTER_COMPATIBILITY = [
  {
    platform: "Windows, macOS & Linux (All Desktop PC OS)",
    details:
      "Desktop workspace automation, app launch and restrictions, website/domain blocking, and supported focus, audio, and appearance controls across Windows, macOS, and Linux (standard OS permissions apply).",
  },
  {
    platform: "Android & iOS (Mobile)",
    details:
      "Local desktop pairing, mode synchronization, an approved-app launcher, and permission-based distraction shielding and Do Not Disturb on Android and iOS devices — your phone (Android or iPhone) syncs with the dock.",
  },
  {
    platform: "Browser Extension",
    details:
      "Purposeful browsing and feed filtering controls through the Nexus Intent Gateway extension on supported desktop Chromium browsers (hiding YouTube recommendations/Shorts, Reddit & X home feeds while keeping direct links & search).",
  },
] as const;

export const KICKSTARTER_FAQS = [
  {
    q: "What is Nexus Ring?",
    a: "Nexus Ring is a USB-C desk dock and magnetic totem that switches your PC (Windows, macOS, or Linux) and paired phone (Android or iPhone) into the workspace you configure. It is a desk device, not a wearable ring.",
  },
  {
    q: "What comes with the assembled Nexus Ring tiers?",
    a: "Every assembled tier includes one Nexus Ring dock, one magnetic totem, a USB-C cable, and lifetime core access to the desktop (Windows, macOS, Linux) and Android & iOS companion apps. The Founder Edition ($89 Early Bird for the first 10, $109 Kickstarter Special for the next 100, then $199) is CNC aluminium and numbered — you will choose Day (Silver) or Night (Obsidian Black) finish in the post-campaign survey. The Maker Edition ($79) is the same brain and software in an assembled 3D-printed body. Estimated hardware delivery is July 2027. Worldwide shipping and applicable taxes are charged separately after the campaign through the pledge manager.",
  },
  {
    q: "What is the Maker Edition ($79)?",
    a: "The Maker Edition is a complete, assembled Nexus Ring in a 3D-printed body — not a DIY kit and not a lesser product. It carries the identical electronics, software, and all six focus features as the aluminium Founder Edition, with lifetime core app access and zero mandatory subscription. It is $79 flat, unlimited, and stays available for the whole campaign, so the people who need the benefit most can always afford it.",
  },
  {
    q: "Which devices does it work with?",
    a: "Nexus Ring works across all major desktop PC operating systems (Windows, macOS, and Linux) and pairs with your phone — Android or iPhone — over your local network, with full mode sync on both. Desktop modes work fully on Mac, Windows, and Linux. Desktop workspace automation, website blocking, and local mobile pairing/focus sync are controlled from your physical desk dock, subject to standard OS permissions and supported browser extensions for feed filtering.",
  },
  {
    q: "Is there a subscription?",
    a: "No mandatory Nexus subscription is required for the core apps included with any reward. Optional cloud AI or third-party services may require separate accounts, API keys, or charges.",
  },
  {
    q: "How is shipping charged?",
    a: "The assembled device is offered with worldwide shipping. Shipping is not included in the assembled hardware pledges ($79, $89, $109, or $199); charges will be collected separately after the campaign through the pledge manager. Final charges depend on destination.",
  },
  {
    q: "Is AI required?",
    a: "No. The core focus controls work without cloud AI. Optional AI can assist with task breakdowns, eligible intent assessments, and session summaries through Gemini, OpenAI, or a compatible local model endpoint. A ChatGPT subscription does not include OpenAI API usage.",
  },
  {
    q: "Are the product images photographs?",
    a: "This site uses three clearly labeled types of visual: actual prototype footage, real app screen recordings, and design concept banners. The prototype photos and feature GIFs show the recorded hardware and software; design banners illustrate the intended production device appearance and are not photographs of manufactured production units. Final production appearance may vary.",
  },
] as const;

export const KICKSTARTER_RISKS = [
  {
    title: "Production & Supply",
    desc: "Component lead times, supplier availability, enclosure manufacturing, and assembly capacity can affect the schedule. We will inspect incoming parts and check assembled units before shipping, and keep backers informed if any supplier or production issue affects delivery.",
  },
  {
    title: "Quality & Compatibility",
    desc: "A tested product still needs consistent quality across every manufactured unit. Nexus works across Windows, macOS, Linux, Android, and iOS through supported OS capabilities, user configuration, and permissions. Browser and OS updates can require compatibility updates. Save your work before using rules that close applications.",
  },
  {
    title: "Fulfillment & Shipping",
    desc: "Packaging, international shipping, customs, and local taxes can affect cost and delivery time. Worldwide shipping and applicable taxes for assembled hardware pledges ($79, $89, $109, $199) are collected separately after the campaign through the pledge manager. Estimated delivery is July 2027.",
  },
  {
    title: "Maker Edition & Focus Outcomes",
    desc: "The Maker Edition is an assembled 3D-printed edition; its printed body will not match the finish or scratch resistance of the CNC aluminium Founder Edition. Nexus helps create boundaries around work; individual results vary and no fixed productivity multiplier is guaranteed. Optional cloud AI and third-party services may carry separate charges.",
  },
] as const;

export const KICKSTARTER_ENVIRONMENTAL =
  "Nexus Ring is built around a durable desk enclosure — CNC aluminium on the Founder Edition, 3D-printed on the Maker Edition — and magnetic physical switching with a wired USB-C connection, eliminating internal lithium-ion batteries that degrade over time and extending the functional lifespan of the hardware.";
