import { GitContentSource, type Story } from "@helios/content-sdk";

const story = (value: Omit<Story, "source">): Story => ({
  ...value,
  source: `https://marici.io/customer-stories/${value.slug}/`,
});
export const stories: Story[] = [
  story({
    slug: "remote-best-practices",
    title: "A remote team. A connected guest experience.",
    industry: "Remote delivery",
    description:
      "How a distributed engineering team supported an integrated guest experience platform for the cruise industry.",
    technologies: ["Java", "React", "Kafka", "AWS", "Docker"],
    challenge:
      "An experience design business needed additional engineering capacity for a cruise guest platform. The remote team had to understand proprietary systems, integrate with an existing team, and support systems across time zones.",
    approach: [
      "An architect worked with the client to identify subject experts and establish knowledge transfer.",
      "The offshore team reproduced the working environment and aligned its delivery process with the client’s.",
      "Code reviews, gated builds, test automation and planned handovers supported releases across connected systems.",
    ],
    outcomes: [
      "A remote team integrated into an existing development process.",
      "Release planning accounted for hardware and connectivity constraints aboard ships.",
      "Time-zone handovers supported continuity across development and operations.",
    ],
  }),
  story({
    slug: "iot-based-predictive-analytics-solution",
    title: "Smarter manufacturing, from machine to cloud.",
    industry: "Manufacturing",
    description:
      "Modernising fabrication software with connected operations, predictive analytics and remote management.",
    image: "/images/manufacturing.webp",
    imageAlt:
      "CNC fabrication machine from the original Marici manufacturing story",
    technologies: [".NET", "Entity Framework", "SQL Server", "IoT"],
    challenge:
      "A fabrication business needed to modernise machine software, bring operations together in the cloud and improve how production data informed decisions.",
    approach: [
      "Built a touch-enabled interface with role-based access.",
      "Connected production data, component management and waste-control workflows.",
      "Introduced 2D and 3D visualisation, fabrication algorithms and an alarm system.",
    ],
    outcomes: [
      "Centralised access to machine and production information.",
      "Connected operational intelligence for production management.",
      "Tools to plan fabrication and manage material use.",
    ],
  }),
  story({
    slug: "magento-based-mobile-application",
    title: "A better way to shop for electronics.",
    industry: "E-commerce",
    description:
      "A Magento-backed mobile commerce experience built to connect products, payments and delivery.",
    image: "/images/commerce.webp",
    imageAlt: "Consumer electronics from the original Marici commerce story",
    technologies: ["Magento", "React Native", "AWS"],
    challenge:
      "An electronics retailer’s existing commerce platform struggled with product management, traffic and customisation. The retailer wanted a mobile experience supported by a more flexible commerce backend.",
    approach: [
      "Aligned the delivery team around the retailer’s operating processes and requirements.",
      "Built the mobile interface in React Native with a Magento backend.",
      "Connected payment and delivery services and deployed the application on AWS.",
    ],
    outcomes: [
      "A mobile shopping experience connected to commerce operations.",
      "Flexible product display, order management and delivery options.",
      "An architecture supporting third-party service integration.",
    ],
  }),
  story({
    slug: "ethereum-based-solution-for-luxury-watches",
    title: "Giving every timepiece a digital history.",
    industry: "Digital platforms",
    description:
      "A decentralised watch registry and marketplace designed around provenance and ownership.",
    image: "/images/watch.webp",
    imageAlt: "Luxury watch from the original Marici watch provenance story",
    technologies: ["Ethereum", "Truffle"],
    challenge:
      "A European luxury watch business wanted a registry for watch profiles and a marketplace that could retain information across a timepiece’s lifecycle.",
    approach: [
      "Developed an Ethereum-enabled registry and marketplace.",
      "Designed registration, verification and monitoring workflows.",
      "Added access permissions for owners, manufacturers and dealers.",
    ],
    outcomes: [
      "A shared record of watch profiles and lifecycle information.",
      "Digital certificate generation to support authenticity checks.",
      "A marketplace connecting multiple participant roles.",
    ],
  }),
  story({
    slug: "iot-based-lock-access-control",
    title: "Your phone becomes the key.",
    industry: "IoT & connected systems",
    description:
      "Connecting mobile devices and physical access systems through a Bluetooth-enabled smart-lock solution.",
    technologies: ["iOS", "Bluetooth LE", "REST APIs"],
    challenge:
      "An access-control business wanted to replace physical keys with a mobile experience that worked with existing hardware and could adapt to future devices.",
    approach: [
      "Researched hardware compatibility and low-energy communication.",
      "Integrated encrypted communication and Bluetooth Low Energy hardware.",
      "Built authority-based permissions and reporting exports.",
    ],
    outcomes: [
      "Mobile access to compatible lock systems.",
      "Configurable access permissions for different users.",
      "Exportable device data and remote management workflows.",
    ],
  }),
  story({
    slug: "quality-assurance-testing",
    title: "Quality built into a connected experience.",
    industry: "Quality engineering",
    description:
      "A test-first approach to functional and technical quality for connected cruise-ship systems.",
    technologies: ["Test automation", "Integration testing", "Agile"],
    challenge:
      "A connected cruise platform needed testing across passenger monitoring, application behaviour and interactions between services.",
    approach: [
      "Paired technical architecture work with a dedicated testing approach.",
      "Adapted a V-model to the project’s functional and operational risks.",
      "Evaluated performance, failure resistance and testability as part of delivery.",
    ],
    outcomes: [
      "Testing aligned with the criticality of each system.",
      "Clearer responsibility for functional and technical quality.",
      "A repeatable approach to integration and regression checks.",
    ],
  }),
  story({
    slug: "communicator-application-for-fleet-drivers-and-managers",
    title: "Keeping drivers and dispatch connected.",
    industry: "Mobility",
    description:
      "A mobile communication and task-management application for fleet drivers and managers.",
    technologies: ["Android", "iOS", "Mobile security"],
    challenge:
      "A fleet technology provider needed a secure application for managers to assign work and for drivers to communicate, update tasks and capture signatures.",
    approach: [
      "Developed a task-assignment and status-management mobile application.",
      "Added direct messaging and location-aware profile setup.",
      "Supported digital signatures and a map view within task workflows.",
    ],
    outcomes: [
      "A common communication channel for drivers and managers.",
      "Visible task progress and a shared activity timeline.",
      "Mobile workflows for accepting work and recording completion.",
    ],
  }),
];
export const content = new GitContentSource(stories);
