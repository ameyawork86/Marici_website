import type { ImageSource, StockImage } from "./images";

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */

export type NavItem = { label: string; description: string; href: string };
export type NavGroup = {
  label: string;
  intro: string;
  items: NavItem[];
  more: { label: string; href: string };
  feature: { title: string; href: string; image: ImageSource; imageAlt: string };
};

export const navGroups: NavGroup[] = [
  {
    label: "What we do",
    intro: "Ways to add engineering capacity, shape a product or fix delivery.",
    items: [
      { label: "Remote development", description: "Dedicated teams and offshore development centres", href: "/remote-development" },
      { label: "Growth Engine", description: "Start-up launchpad and enterprise enabler", href: "/growth-engine" },
      { label: "DevOps assessment", description: "A five-question look at your delivery workflow", href: "/devops-assessment" },
    ],
    more: { label: "Start a conversation", href: "/connect-with-us" },
    feature: {
      title: "A remote team. A connected guest experience.",
      href: "/customer-stories/remote-best-practices",
      image: "devs-monitors",
      imageAlt: "Two developers working at laptops and monitors in a bright office",
    },
  },
  {
    label: "Capabilities",
    intro: "Focused engineering practices, connected to the wider Helios group.",
    items: [
      { label: "Microsoft practice", description: "Dynamics 365, Microsoft 365, SharePoint and .NET", href: "/microsoft-practice" },
      { label: "Python & Django", description: "Web applications, APIs and data workflows", href: "/python-development-services" },
      { label: "Engineering across Helios", description: "The group's wider technology services", href: "https://www.heliossolutions.co/" },
    ],
    more: { label: "See all customer stories", href: "/customer-stories" },
    feature: {
      title: "Smarter manufacturing, from machine to cloud.",
      href: "/customer-stories/iot-based-predictive-analytics-solution",
      image: "/images/manufacturing.webp",
      imageAlt: "CNC fabrication machine from the original Marici manufacturing story",
    },
  },
  {
    label: "Who we are",
    intro: "A remote-first engineering business, part of the Helios group.",
    items: [
      { label: "About Marici", description: "Remote by design, simple by habit", href: "/about-marici" },
      { label: "The Helios Group", description: "Our sister brands and the wider ecosystem", href: "/the-helios-group" },
      { label: "Insights", description: "Perspectives on remote engineering and delivery", href: "/insights" },
    ],
    more: { label: "Connect with us", href: "/connect-with-us" },
    feature: {
      title: "A remote team is a system, not a location.",
      href: "/insights/designing-a-remote-team-that-works-as-one",
      image: "video-call",
      imageAlt: "A laptop showing a video meeting with several participants",
    },
  },
];

/* ------------------------------------------------------------------ */
/* Services (home services stack + footer)                             */
/* ------------------------------------------------------------------ */

export type Service = {
  slug: string;
  title: string;
  line: string;
  description: string;
  covers: string[];
  image: StockImage;
  imageAlt: string;
  drawing: "rings" | "rise" | "loop" | "grid" | "brackets";
};

export const services: Service[] = [
  {
    slug: "remote-development",
    title: "Remote development",
    line: "Your team, without the borders.",
    description:
      "A dedicated engineering team or an offshore development centre that works inside your process: your backlog, your reviews, your definition of done.",
    covers: ["Dedicated teams", "Offshore development centre", "Time-shifted delivery", "Digital specialists"],
    image: "team-pairing",
    imageAlt: "Two engineers reviewing code together at a desk",
    drawing: "rings",
  },
  {
    slug: "growth-engine",
    title: "Growth Engine",
    line: "From what-if to what's next.",
    description:
      "Product thinking and engineering for a start-up's first version, or for an established business making room for its next move.",
    covers: ["Proof of concept", "Product discovery", "Modernisation", "Team scale-up"],
    image: "sticky-notes",
    imageAlt: "Sticky notes on a wall during a planning workshop",
    drawing: "rise",
  },
  {
    slug: "devops-assessment",
    title: "DevOps assessment",
    line: "Find the friction between code and customer.",
    description:
      "Five questions about how your code reaches production, how you recover and who owns what. A starting point for a better delivery conversation.",
    covers: ["Build and release", "Observability", "Recovery", "Runbooks and handovers"],
    image: "server-rack",
    imageAlt: "Rows of servers in a data centre",
    drawing: "loop",
  },
  {
    slug: "microsoft-practice",
    title: "Microsoft practice",
    line: "Make your Microsoft systems work together.",
    description:
      "Dynamics 365, Microsoft 365, SharePoint and .NET engineering, shaped around the workflows your people use every day.",
    covers: ["Dynamics 365", "SharePoint & Microsoft 365", ".NET applications", "Modernisation planning"],
    image: "office-glass",
    imageAlt: "A bright open-plan office with glass meeting rooms",
    drawing: "grid",
  },
  {
    slug: "python-development-services",
    title: "Python & Django",
    line: "Readable foundations for complex work.",
    description:
      "Django applications, APIs, integrations and data workflows, with clear interfaces and tests that support how the product will grow.",
    covers: ["Django applications", "APIs & integrations", "Data workflows", "Upgrades & support"],
    image: "code-screen",
    imageAlt: "Code on a monitor in a dark editor theme",
    drawing: "brackets",
  },
];

/* ------------------------------------------------------------------ */
/* Engagement models + the time dial patterns                          */
/* ------------------------------------------------------------------ */

/** Hours are on the visitor's local clock, 0-24. A span may wrap past midnight. */
export type Span = [start: number, end: number];

export type Model = {
  name: string;
  short: string;
  description: string;
  fit: string;
  /** Illustrative pattern for the dial: when the Marici team works, in the visitor's time. */
  team: Span[];
  note: string;
};

export const yourDay: Span = [9, 17];

export const models: Model[] = [
  {
    name: "Fully distributed",
    short: "Distributed",
    description:
      "A cross-functional team working across locations, with shared ownership and clear communication.",
    fit: "For businesses already comfortable with remote collaboration.",
    team: [[6, 14], [13, 21]],
    note: "Engineers in more than one time zone pick up where the last one stopped.",
  },
  {
    name: "Hybrid",
    short: "Hybrid",
    description:
      "Onsite and remote specialists working together, with an agreed rhythm for decisions and delivery.",
    fit: "For teams that need local context and distributed expertise.",
    team: [[9, 17], [12, 20]],
    note: "Someone sits close to your team; the rest of the team works a shifted day.",
  },
  {
    name: "Time-shifted resources",
    short: "Time-shifted",
    description:
      "Engineering capacity arranged around your working hours and the handovers your product needs.",
    fit: "For projects that benefit from work across time zones.",
    team: [[15, 23]],
    note: "Work continues after your day ends, with a written handover before the next.",
  },
  {
    name: "Offshore development centre",
    short: "ODC",
    description:
      "A dedicated engineering team and delivery environment that extends your own organisation.",
    fit: "For sustained product development and long-term capacity.",
    team: [[7, 15]],
    note: "A dedicated team with a fixed overlap window for planning and reviews.",
  },
];

/* ------------------------------------------------------------------ */
/* Process (five steps from first call to a running team)              */
/* ------------------------------------------------------------------ */

export type ProcessStep = { title: string; heading: string; text: string; detail: string; drawing: "question" | "plan" | "onboard" | "build" | "improve" };

export const processSteps: ProcessStep[] = [
  {
    title: "Understand",
    heading: "First, the right questions.",
    text: "Your product, your people and the problem worth solving. We build a shared picture before anyone proposes a plan.",
    detail: "Discovery call, context, constraints",
    drawing: "question",
  },
  {
    title: "Shape",
    heading: "A team and a way of working that fit.",
    text: "We agree the skills, the engagement model, overlap hours, tools, access and what done means for your product.",
    detail: "Engagement model, scope, working agreement",
    drawing: "plan",
  },
  {
    title: "Onboard",
    heading: "Learn the product. Ship something small.",
    text: "A working environment, knowledge transfer from your experts and a first bounded change that travels through your real release process.",
    detail: "Environment, knowledge transfer, first change",
    drawing: "onboard",
  },
  {
    title: "Build together",
    heading: "One backlog. One definition of done.",
    text: "Planning, code review, gated builds, test automation and written handovers that keep work moving across time zones.",
    detail: "Sprints, reviews, handovers",
    drawing: "build",
  },
  {
    title: "Keep improving",
    heading: "Adjust the engagement as the product grows.",
    text: "We review where work waits, what context goes missing and whether the team still fits the work, then change it together.",
    detail: "Retrospectives, model reviews",
    drawing: "improve",
  },
];

/* ------------------------------------------------------------------ */
/* FAQ, group brands, covers                                           */
/* ------------------------------------------------------------------ */

export const remoteFaq = [
  {
    question: "How does an offshore development centre work?",
    answer:
      "An ODC is a dedicated team and development environment that extends your organisation. Together we define roles, infrastructure, access, ways of working and ownership before delivery starts.",
  },
  {
    question: "Can Marici work alongside our existing engineers?",
    answer:
      "Yes. The engagement can extend your existing team. We agree how code review, planning, documentation and decision-making fit your current process.",
  },
  {
    question: "How are time-zone differences handled?",
    answer:
      "We agree overlap hours for decisions, use written updates for context and define handover responsibilities. The right schedule depends on your team’s location and support needs.",
  },
  {
    question: "What about security, intellectual property and AI tools?",
    answer:
      "Access, confidentiality, intellectual property and approved tools should be agreed in the engagement terms. Any AI-assisted development needs your approval and should follow the project’s data-handling and review requirements.",
  },
  {
    question: "How do we get started?",
    answer:
      "Tell us about your product, current team and delivery challenge. We can then discuss the skills, engagement model and first piece of work that fit your situation.",
  },
];

/** Sister brands in the revamp plan's scope (RaDelta and SwissHelios are not part of it). */
export const groupBrands = [
  {
    name: "Helios Solutions",
    description: "The group's flagship: software engineering and technology services.",
    url: "https://www.heliossolutions.co/",
  },
  {
    name: "Helios Benelux",
    description: "A regional connection for businesses in the Netherlands and Belgium.",
    url: "https://heliosbenelux.nl/",
  },
  {
    name: "Nordic Helios",
    description: "Dedicated remote teams and technology consulting for Nordic companies.",
    url: "https://nordichelios.com/",
  },
  {
    name: "SOL BI",
    description: "Business intelligence that answers questions about your data in plain language.",
    url: "https://solbi.ai/",
  },
];

/** Cover image per customer story: the original Marici photo where one exists. */
export const storyCovers: Record<string, { src: ImageSource; alt: string }> = {
  "remote-best-practices": { src: "devs-monitors", alt: "Two developers working at laptops and monitors in a bright office" },
  "iot-based-predictive-analytics-solution": { src: "/images/manufacturing.webp", alt: "CNC fabrication machine from the original Marici manufacturing story" },
  "magento-based-mobile-application": { src: "/images/commerce.webp", alt: "An electronics store with rows of laptops on display" },
  "ethereum-based-solution-for-luxury-watches": { src: "/images/watch.webp", alt: "A luxury wristwatch" },
  "iot-based-lock-access-control": { src: "phone-door", alt: "A smartphone app controlling a smart lock fitted to a door" },
  "quality-assurance-testing": { src: "mobile-ui", alt: "A hand holding a phone that shows a mobile app dashboard" },
  "communicator-application-for-fleet-drivers-and-managers": { src: "truck-lot", alt: "Aerial view of freight trucks parked in a lot" },
};

export const insightCovers: Record<string, { src: StockImage; alt: string }> = {
  "designing-a-remote-team-that-works-as-one": { src: "video-call", alt: "A laptop showing a video meeting with several participants" },
  "before-you-add-another-developer": { src: "sticky-notes", alt: "Sticky notes on a planning wall" },
  "a-better-first-conversation-about-devops": { src: "server-rack", alt: "Servers in a data centre" },
  "the-first-thirty-days-of-an-engineering-engagement": { src: "team-pairing", alt: "Two engineers working through code together" },
  "choosing-an-offshore-development-model": { src: "wall-clocks", alt: "A wall of clocks showing different times" },
  "ai-assisted-engineering-with-clear-boundaries": { src: "code-dark", alt: "Code on a dark screen" },
};

/** Things a visitor might bring to the first conversation (CTA marquee). */
export const conversationStarters = [
  "A product idea",
  "A team that needs more hands",
  "A release that keeps slipping",
  "A legacy system",
  "A Microsoft workflow",
  "A Python platform",
  "A start-up MVP",
];

/** Industries from the published customer stories (home marquee). */
export const industries = [
  "Manufacturing",
  "Cruise & hospitality",
  "E-commerce",
  "Connected devices",
  "Luxury goods",
  "Mobility & fleet",
  "Quality engineering",
];
