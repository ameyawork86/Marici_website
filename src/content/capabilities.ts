import type { StockImage } from "./images";

export type Capability = {
  slug: "microsoft-practice" | "python-development-services";
  name: string;
  title: string;
  description: string;
  lead: string;
  intro: string;
  body: string;
  image: StockImage;
  imageAlt: string;
  items: { title: string; text: string; image: StockImage }[];
  tags: string[];
  faq: { question: string; answer: string }[];
  stories: string[];
};

export const capabilities: Record<Capability["slug"], Capability> = {
  "microsoft-practice": {
    slug: "microsoft-practice",
    name: "Microsoft practice",
    title: "Make your Microsoft systems work together.",
    description: "Connect your business workflows with Dynamics 365, Microsoft 365, SharePoint and .NET engineering.",
    lead: "Practical engineering for the tools your people use every day, from business workflows to custom applications.",
    intro: "Start with the workflow, then choose the technology.",
    body: "Business systems work best when they fit how people actually work. We help connect applications, untangle manual steps and plan changes around the systems you already depend on.",
    image: "office-glass",
    imageAlt: "A bright open-plan office with glass meeting rooms",
    items: [
      {
        title: "Dynamics 365",
        text: "Business workflow customisation, integrations and application support around your operational requirements.",
        image: "dashboard-laptop",
      },
      {
        title: "SharePoint & Microsoft 365",
        text: "Collaboration, document workflows and intranet experiences shaped around the people using them.",
        image: "colleagues",
      },
      {
        title: ".NET applications",
        text: "Custom applications, APIs and integrations connecting your business systems.",
        image: "code-desk",
      },
      {
        title: "Modernisation planning",
        text: "Understand older integrations, dependencies and migration options before committing to change.",
        image: "sticky-notes",
      },
    ],
    tags: ["Dynamics 365", "Microsoft 365", "SharePoint", ".NET", "Azure"],
    faq: [
      {
        question: "Can you help with an existing Microsoft environment?",
        answer:
          "Yes. We start by understanding your current applications, integrations and pain points. Scope and access are agreed before changes are made.",
      },
      {
        question: "What should we share before a Microsoft project?",
        answer:
          "Describe your current applications, integrations and what you want to change. We can then discuss the relevant experience, access requirements and scope.",
      },
    ],
    stories: ["iot-based-predictive-analytics-solution", "remote-best-practices"],
  },
  "python-development-services": {
    slug: "python-development-services",
    name: "Python & Django",
    title: "Clear thinking. Thoughtful Python engineering.",
    description: "Python and Django engineering for web applications, APIs, integrations and data workflows.",
    lead: "Web applications, APIs and data workflows built around the problem you need to solve.",
    intro: "A readable foundation for complex work.",
    body: "Python can connect a product’s web experience, business logic and data workflows. We focus on clear interfaces, maintainable code and tests that support the way your application will evolve.",
    image: "code-screen",
    imageAlt: "Code on a monitor in a dark editor theme",
    items: [
      {
        title: "Django applications",
        text: "Web applications and administrative workflows with an agreed approach to authentication, permissions and data.",
        image: "laptop-typing",
      },
      {
        title: "APIs & integrations",
        text: "Services that connect your application with the systems and information it needs.",
        image: "code-dark",
      },
      {
        title: "Data workflows",
        text: "Processing, transformation and automation for the information behind your product.",
        image: "dashboard-laptop",
      },
      {
        title: "Modernisation & support",
        text: "Understand an existing Python codebase, plan upgrades and improve the parts that create delivery friction.",
        image: "focused-work",
      },
    ],
    tags: ["Python", "Django", "REST APIs", "Data processing", "Automated testing"],
    faq: [
      {
        question: "Is Django part of this practice?",
        answer:
          "Yes. Python and Django are presented together here so you can discuss the whole application rather than choose between separate technology pages.",
      },
      {
        question: "Can your engineers work with our current team?",
        answer:
          "Yes. We can discuss extending your team or taking on an agreed part of the application. Roles, reviews and ownership are decided together.",
      },
    ],
    stories: ["remote-best-practices", "quality-assurance-testing"],
  },
};
