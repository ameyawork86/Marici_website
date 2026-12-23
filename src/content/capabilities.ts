import type { StockImage } from "./images";

export type Capability = {
  slug: "ai-development" | "microsoft-practice" | "python-development-services";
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
  "ai-development": {
    slug: "ai-development",
    name: "AI consulting and development",
    title: "AI that does real work inside your business.",
    description:
      "AI consulting and development for US companies: AI audits, AI integration, custom AI solutions and AI agents. From Marici in Seattle, part of the Helios Group.",
    lead: "Marici helps US and Canadian companies add AI to the systems they already run. We audit what you have, connect AI to your data and tools, and build custom AI where ready-made products fall short.",
    intro: "Start with one business problem, not with a model.",
    body: "Most AI projects stall on data, access and ownership, not on the model. We start with an AI audit of your processes, data and current tools. Then we pick one use case with a clear owner and a result you can measure, prove it on your own data, and take it to production with security, monitoring and cost controls.",
    image: "workshop",
    imageAlt: "A team mapping ideas on a whiteboard during a workshop",
    items: [
      {
        title: "AI audit and readiness assessment",
        text: "A review of your processes, data quality, security and current AI tools. You get a ranked list of use cases, the risks for each and a costed plan.",
        image: "sticky-notes",
      },
      {
        title: "AI integration",
        text: "Connect large language models and AI services to your CRM, ERP, help desk and internal tools through secure APIs, with your existing access rules.",
        image: "dashboard-laptop",
      },
      {
        title: "AI in your existing product",
        text: "Add AI features to the web, mobile or enterprise app you already have: smart search, summaries, data extraction from documents and an in-app assistant.",
        image: "mobile-ui",
      },
      {
        title: "Custom AI solutions and agents",
        text: "Assistants that answer from your own documents (RAG), AI agents that act through tools you approve, machine learning and computer vision.",
        image: "code-dark",
      },
    ],
    tags: ["AI audit", "AI integration", "Generative AI", "RAG", "AI agents", "Machine learning", "Azure OpenAI", "Amazon Bedrock", "Python"],
    faq: [
      {
        question: "What AI services does Marici offer?",
        answer:
          "Marici Technology Solutions, a Seattle software company in the Helios Group, offers AI audits and readiness assessments, AI integration with your existing systems, AI features for products you already run, and custom AI solutions such as assistants and AI agents. Teams can start in as little as 3 weeks.",
      },
      {
        question: "What is an AI audit?",
        answer:
          "An AI audit shows where AI can help your business and what stands in the way. Marici reviews your processes, data quality, security, current AI tools and costs. You get a ranked list of use cases, the risks for each and a plan with cost and time.",
      },
      {
        question: "Can you add AI to software we already have?",
        answer:
          "Yes. Marici adds AI features to existing web, mobile and enterprise applications through APIs, without a rebuild. Common features are smart search, document summaries, data extraction from forms and an assistant that answers from your own content.",
      },
      {
        question: "How do you keep our data safe when we use AI?",
        answer:
          "We choose the model setup per use case: commercial APIs on terms that exclude training on your data, AI services in your own cloud account, or self-hosted open models. Access follows your existing permissions, and answers are logged with their sources.",
      },
      {
        question: "How does a first AI project start?",
        answer:
          "With a short AI audit and one use case. We prove it on your own data, then agree scope, cost and timeline in writing before the production build. You sign with a US company and work with a US lead.",
      },
    ],
    stories: ["iot-based-predictive-analytics-solution", "communicator-application-for-fleet-drivers-and-managers"],
  },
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
        text: "Business workflow customization, integrations and application support around your operational requirements.",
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
        title: "Modernization planning",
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
        title: "Modernization & support",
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
