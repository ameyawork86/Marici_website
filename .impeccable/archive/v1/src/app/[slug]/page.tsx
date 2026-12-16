import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Arrow, Faq, Icon } from "@helios/ui";
import {
  ButtonLink,
  CallToAction,
  PageHero,
  Process,
  StoryCard,
} from "@/components/blocks";
import { ContactForm } from "@/components/contact-form";
import { EngagementModels } from "@/components/engagement-models";
import { Assessment } from "@/components/assessment";
import { groupBrands, remoteFaq } from "@/content/site";
import { stories } from "@/content/stories";
import { pageMetadata } from "@/lib/metadata";

const pages: Record<string, { title: string; description: string }> = {
  "remote-development": {
    title: "Remote development",
    description:
      "Dedicated remote engineering teams and offshore development centres, built around your product and ways of working.",
  },
  "growth-engine": {
    title: "Growth Engine",
    description:
      "Product thinking, practical engineering and the right people to help startups and enterprises take their next step.",
  },
  "microsoft-practice": {
    title: "Microsoft practice",
    description:
      "Connect your business workflows with Dynamics 365, Microsoft 365, SharePoint and .NET engineering.",
  },
  "python-development-services": {
    title: "Python & Django",
    description:
      "Python and Django engineering for web applications, APIs, integrations and data workflows.",
  },
  "about-marici": {
    title: "About Marici",
    description:
      "We believe distance should never get in the way of good work. Meet the thinking behind our remote-first approach.",
  },
  "the-helios-group": {
    title: "The Helios Group",
    description:
      "Get to know the connected engineering businesses and distinct perspectives in the Helios ecosystem.",
  },
  "devops-assessment": {
    title: "DevOps assessment",
    description:
      "Take a short self-assessment of your build, release and operations workflow. No email needed.",
  },
  "connect-with-us": {
    title: "Connect with us",
    description:
      "Tell Marici about your next project, engineering challenge, startup or partnership idea.",
  },
  "privacy-policy": {
    title: "Privacy notice",
    description:
      "How this Marici website handles inquiry details and essential browser storage.",
  },
  "cookie-policy": {
    title: "Cookies & browser storage",
    description:
      "Learn about essential storage and the absence of optional tracking on this website.",
  },
  terms: {
    title: "Website terms",
    description:
      "Information about using this website and discussing services with Marici.",
  },
  "thank-you-for-your-interest": {
    title: "Keep the conversation going",
    description:
      "Explore Marici’s work and remote engineering approach while planning your next step.",
  },
};
export function generateStaticParams() {
  return Object.keys(pages).map((slug) => ({ slug }));
}
export const dynamicParams = false;
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = pages[slug];
  if (!page) return {};
  return {
    ...pageMetadata(page.title, page.description, `/${slug}`),
    ...(slug === "thank-you-for-your-interest"
      ? { robots: { index: false, follow: false } }
      : {}),
  };
}

function Remote() {
  return (
    <>
      <PageHero
        crumb="Remote development"
        title="Your ambition. Our people. One team."
        description="Remote engineering built around your product, your processes, and the way you want to grow."
      >
        <ButtonLink href="/connect-with-us?intent=expert">
          Find your engagement model
        </ButtonLink>
      </PageHero>
      <section className="section">
        <div className="container intro-grid">
          <h2>
            More than capacity.
            <br />A real extension of your team.
          </h2>
          <div>
            <p className="lead">
              An offshore development centre should bring people closer to the
              work.
            </p>
            <p>
              We agree how we’ll plan, communicate, review and deliver before we
              write the first line of code. Whether you need a fully distributed
              team or a hybrid model, your context shapes the engagement.
            </p>
          </div>
        </div>
      </section>
      <section className="section surface">
        <div className="container">
          <div className="section-heading">
            <h2>Four ways to work together.</h2>
            <p>
              Choose a starting point.
              <br />
              We’ll shape the details with you.
            </p>
          </div>
          <EngagementModels />
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-heading">
            <h2>The foundations of a useful ODC.</h2>
            <p>The people are only the beginning.</p>
          </div>
          <div className="offering-grid">
            {[
              {
                title: "Turnkey ODC",
                text: "A dedicated development environment, team structure and agreed delivery process.",
              },
              {
                title: "Infrastructure buildout",
                text: "An environment tailored to your engineering requirements, access controls and tooling.",
              },
              {
                title: "Digital specialists",
                text: "Focused technical skills to complement your team or address a particular challenge.",
              },
              {
                title: "Shared infrastructure",
                text: "Development infrastructure arranged around the capacity your existing team needs.",
              },
            ].map((item) => (
              <div key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section ink">
        <div className="container intro-grid">
          <h2>
            Clear communication.
            <br />
            Visible ownership.
          </h2>
          <div>
            <p className="lead">
              Good remote work is designed, not left to chance.
            </p>
            <ul className="check-list">
              <li>Agreed overlap hours and written handovers.</li>
              <li>Shared backlog, review process and definition of done.</li>
              <li>
                Access controls, confidentiality and IP terms established up
                front.
              </li>
              <li>AI-assisted tools discussed and approved for the project.</li>
              <li>A working rhythm that changes when your needs do.</li>
            </ul>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <h2 className="spaced-heading">
            Build the relationship.
            <br />
            Then build the software.
          </h2>
          <Process />
        </div>
      </section>
      <section className="section surface">
        <div className="container">
          <div className="section-heading">
            <h2>Remote delivery, in practice.</h2>
            <Link className="text-link" href="/customer-stories">
              See all stories
              <Arrow diagonal />
            </Link>
          </div>
          <div className="featured-stories">
            <StoryCard story={stories[0]} featured />
            <StoryCard story={stories[5]} featured />
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container faq-grid">
          <h2>Let’s clear a few things up.</h2>
          <Faq items={remoteFaq} />
        </div>
      </section>
      <CallToAction title="Let’s find your way of working." />
    </>
  );
}
function Growth() {
  return (
    <>
      <PageHero
        crumb="Growth Engine"
        title="A good idea deserves a way forward."
        description="From an early-stage product to an established business, connect the people, processes and technology behind your next move."
      >
        <ButtonLink href="/connect-with-us?intent=startup">
          Talk about your next step
        </ButtonLink>
      </PageHero>
      <section className="section">
        <div className="container growth-options">
          <article id="startup">
            <div className="growth-symbol">
              <Icon name="code" size={36} />
            </div>
            <h2>Start-up Launchpad</h2>
            <p className="lead">
              Turn the question “could this work?” into something you can test.
            </p>
            <p>
              We work with you to explore the problem, shape a proof of concept
              and plan the engineering needed for a usable first product.
            </p>
            <ul className="check-list">
              <li>Mentoring and product discovery</li>
              <li>Market and requirements research</li>
              <li>Proof-of-concept engineering</li>
              <li>Team scale-up and delivery planning</li>
            </ul>
            <ButtonLink href="/connect-with-us?intent=startup" secondary>
              Discuss your startup
            </ButtonLink>
          </article>
          <article id="enterprise">
            <div className="growth-symbol blue">
              <Icon name="people" size={36} />
            </div>
            <h2>Enterprise Enabler</h2>
            <p className="lead">
              Keep the business moving while making room for what comes next.
            </p>
            <p>
              Modernisation needs context. We help you understand existing
              systems, identify practical improvements and plan change around
              your business.
            </p>
            <ul className="check-list">
              <li>Technology consulting and advisory</li>
              <li>Implementation and integration</li>
              <li>Upgrades and migration planning</li>
              <li>Quality engineering and dedicated teams</li>
            </ul>
            <ButtonLink href="/connect-with-us?intent=expert" secondary>
              Discuss your business
            </ButtonLink>
          </article>
        </div>
      </section>
      <section className="section ink">
        <div className="container intro-grid">
          <h2>
            Progress starts
            <br />
            with understanding.
          </h2>
          <div>
            <p className="lead">
              A team, a tool or a new platform is useful when it answers the
              right question.
            </p>
            <p>
              We begin with your business context, test the riskiest assumptions
              and make the next engineering decision visible. The plan should be
              understandable to the people who depend on it.
            </p>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <h2 className="spaced-heading">
            A shared path from idea to delivery.
          </h2>
          <Process />
        </div>
      </section>
      <CallToAction title="What’s your next chapter?" />
    </>
  );
}
const capabilities = {
  "microsoft-practice": {
    crumb: "Microsoft practice",
    title: "Make your Microsoft systems work together.",
    description:
      "Practical engineering for the tools your people use every day, from business workflows to custom applications.",
    intro: "Start with the workflow, then choose the technology.",
    body: "Business systems work best when they fit how people actually work. We help connect applications, untangle manual steps and plan changes around the systems you already depend on.",
    items: [
      {
        title: "Dynamics 365",
        text: "Business workflow customisation, integrations and application support around your operational requirements.",
      },
      {
        title: "SharePoint & Microsoft 365",
        text: "Collaboration, document workflows and intranet experiences shaped around the people using them.",
      },
      {
        title: ".NET applications",
        text: "Custom applications, APIs and integrations connecting your business systems.",
      },
      {
        title: "Modernisation planning",
        text: "Understand older integrations, dependencies and migration options before committing to change.",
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
  },
  "python-development-services": {
    crumb: "Python & Django",
    title: "Clear thinking. Thoughtful Python engineering.",
    description:
      "Web applications, APIs and data workflows built around the problem you need to solve.",
    intro: "A readable foundation for complex work.",
    body: "Python can connect a product’s web experience, business logic and data workflows. We focus on clear interfaces, maintainable code and tests that support the way your application will evolve.",
    items: [
      {
        title: "Django applications",
        text: "Web applications and administrative workflows with an agreed approach to authentication, permissions and data.",
      },
      {
        title: "APIs & integrations",
        text: "Services that connect your application with the systems and information it needs.",
      },
      {
        title: "Data workflows",
        text: "Processing, transformation and automation for the information behind your product.",
      },
      {
        title: "Modernisation & support",
        text: "Understand an existing Python codebase, plan upgrades and improve the parts that create delivery friction.",
      },
    ],
    tags: [
      "Python",
      "Django",
      "REST APIs",
      "Data processing",
      "Automated testing",
    ],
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
  },
};
function Capability({ slug }: { slug: keyof typeof capabilities }) {
  const page = capabilities[slug];
  return (
    <>
      <PageHero
        crumb={page.crumb}
        title={page.title}
        description={page.description}
      >
        <ButtonLink href={`/connect-with-us?intent=expert&topic=${slug}`}>
          Discuss your project
        </ButtonLink>
      </PageHero>
      <section className="section">
        <div className="container intro-grid">
          <h2>{page.intro}</h2>
          <p className="lead">{page.body}</p>
        </div>
      </section>
      <section className="section surface">
        <div className="container">
          <h2 className="spaced-heading">Where we can help.</h2>
          <div className="offering-grid">
            {page.items.map((item) => (
              <div key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
          <div className="tags capability-tags">
            {page.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <h2 className="spaced-heading">
            The technology is part of the picture.
            <br />
            The way we work matters too.
          </h2>
          <Process />
        </div>
      </section>
      <section className="section surface">
        <div className="container faq-grid">
          <h2>A little more context.</h2>
          <Faq items={page.faq} />
        </div>
      </section>
      <CallToAction />
    </>
  );
}
function About() {
  return (
    <>
      <PageHero
        crumb="About Marici"
        title="Different places. A shared way of thinking."
        description="We’re a tech-loving bunch who believe the only truly local thing is the planet."
      >
        <ButtonLink href="/connect-with-us">Meet your next team</ButtonLink>
      </PageHero>
      <section className="section">
        <div className="container intro-grid">
          <h2>The office isn’t the only place good work happens.</h2>
          <div>
            <p className="lead">
              Distance changes how we work. It doesn’t change how much we care
              about the result.
            </p>
            <p>
              Marici helps businesses build and work with remote engineering
              teams. Some engagements bring us into the same room. Others
              connect people across locations and time zones. In every case, the
              work starts with understanding each other.
            </p>
            <p>
              Our original story spans applications for manufacturing, commerce,
              connected systems and cruise experiences. The common thread is a
              practical approach to people, process and technology.
            </p>
          </div>
        </div>
      </section>
      <section className="about-statement">
        <div className="container">
          <span className="about-ring" aria-hidden="true" />
          <h2>
            Simple to understand.
            <br />
            Easier to build on.
          </h2>
          <p>
            That’s the idea behind our code.
            <br />
            And the relationships we build.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container intro-grid">
          <h2>
            Simplicity is
            <br />
            part of our DNA.
          </h2>
          <div>
            <p className="lead">
              Our original brand story draws inspiration from Hangul: a writing
              system designed to make communication more accessible.
            </p>
            <p>
              That idea carries into our work. Clear intentions in code. Shared
              context in communication. Processes people can understand and use.
            </p>
            <p>
              We ask questions, write things down and make responsibilities
              visible. Good engineering should make the complex understandable.
            </p>
          </div>
        </div>
      </section>
      <section className="section surface">
        <div className="container">
          <h2 className="spaced-heading">What you can expect from us.</h2>
          <div className="principles">
            <div>
              <h3>People who ask why</h3>
              <p>The requirement matters. So does the reason behind it.</p>
            </div>
            <div>
              <h3>Communication with context</h3>
              <p>Clear updates, written decisions and space for questions.</p>
            </div>
            <div>
              <h3>A product mindset</h3>
              <p>Engineering decisions connected to what the business needs.</p>
            </div>
            <div>
              <h3>Shared ownership</h3>
              <p>
                Agreed responsibilities, useful reviews and visible progress.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container group-intro">
          <div>
            <h2>
              Our perspective.
              <br />A wider ecosystem.
            </h2>
            <p>
              Marici is connected to the Helios group of engineering businesses.
              Explore the people and practices across the ecosystem.
            </p>
            <Link className="text-link" href="/the-helios-group">
              Meet the Helios ecosystem
              <Arrow diagonal />
            </Link>
          </div>
          <div className="wordmark-panel">
            marici<span>Connected through Helios.</span>
          </div>
        </div>
      </section>
      <CallToAction title="The next good idea could be yours." />
    </>
  );
}
function Group() {
  return (
    <>
      <PageHero
        crumb="The Helios Group"
        title="Distinct perspectives. Connected expertise."
        description="A group of engineering businesses with different audiences and a shared interest in helping good ideas become useful software."
      />
      <section className="section">
        <div className="container">
          <div className="intro-grid">
            <h2>Meet the wider ecosystem.</h2>
            <p className="lead">
              Marici brings a remote-first perspective. Our sister brands
              connect that approach to regional experience, broader engineering
              practices and specialist products.
            </p>
          </div>
          <div className="group-brand-list">
            {groupBrands.map((brand) => (
              <a key={brand.name} href={brand.url} className="group-brand-row">
                <h3>{brand.name}</h3>
                <p>{brand.description}</p>
                <Arrow diagonal />
              </a>
            ))}
          </div>
        </div>
      </section>
      <CallToAction
        title="Not sure where to begin?"
        description="Tell us what you need. We’ll help find the right conversation."
      />
    </>
  );
}
function DevOps() {
  return (
    <>
      <PageHero
        crumb="DevOps assessment"
        title="Less friction between code and customer."
        description="Take a short look at your delivery habits. Five questions to help you decide where a deeper conversation could be useful."
      >
        <a className="button" href="#assessment">
          Take the self-assessment
          <Arrow />
        </a>
      </PageHero>
      <section className="section">
        <div className="container assessment-layout" id="assessment">
          <div>
            <h2>Where does delivery get difficult?</h2>
            <p>
              Think about the way your team works today. There are no right
              answers here, just a starting point.
            </p>
            <ul className="check-list">
              <li>Build and release workflows</li>
              <li>Observability and response</li>
              <li>Recovery and infrastructure</li>
              <li>Documentation and handovers</li>
            </ul>
          </div>
          <Assessment />
        </div>
      </section>
      <section className="section surface">
        <div className="container intro-grid">
          <h2>A conversation grounded in your workflow.</h2>
          <div>
            <p className="lead">
              The questionnaire can suggest where to look. Your team provides
              the context.
            </p>
            <p>
              For a deeper review, we can discuss your current pipeline,
              operational responsibilities and the changes you’re considering.
              Scope, access and deliverables are agreed before any technical
              work begins.
            </p>
          </div>
        </div>
      </section>
      <CallToAction title="Let’s talk about your delivery workflow." />
    </>
  );
}
function Contact() {
  return (
    <>
      <section className="contact-heading">
        <div className="container">
          <h1>
            What could we
            <br />
            build together?
          </h1>
          <p className="lead">
            A product, a team, a new possibility.
            <br />
            Tell us where you’d like to go.
          </p>
        </div>
      </section>
      <section className="contact-section">
        <div className="container contact-layout">
          <aside>
            <h2>
              Good conversations
              <br />
              start here.
            </h2>
            <p>
              Share a little context. We’ll use it to understand your needs and
              discuss a sensible next step.
            </p>
            <a className="contact-email" href="mailto:info@marici.io">
              info@marici.io
              <Arrow diagonal />
            </a>
            <div className="contact-expect">
              <h3>What happens next?</h3>
              <p>
                We read your inquiry, work out who can help and continue the
                conversation about your goals and constraints.
              </p>
              <h3>Have something confidential?</h3>
              <p>
                Ask about an NDA first. Keep sensitive project details out of
                your initial message.
              </p>
            </div>
          </aside>
          <Suspense fallback={<p>Loading inquiry form…</p>}>
            <ContactForm connected={Boolean(process.env.MARICI_LEAD_API_URL)} />
          </Suspense>
        </div>
      </section>
    </>
  );
}
function Legal({ slug }: { slug: string }) {
  const title = pages[slug].title;
  return (
    <>
      <PageHero
        crumb={title}
        title={title}
        description={pages[slug].description}
      />
      <section className="section">
        <div className="container legal-copy">
          {slug === "privacy-policy" ? (
            <>
              <h2>Information you choose to share</h2>
              <p>
                The inquiry form asks for a name, email address and a
                description of your request. Company details are optional.
                Please do not include sensitive personal information or
                confidential project materials in your first inquiry.
              </p>
              <h2>How an inquiry is sent</h2>
              <p>
                When the form offers “Prepare email inquiry”, it creates a draft
                for your own email app. The website does not submit that draft
                to Marici. You decide whether to send it. When direct submission
                is available, the form clearly labels the action “Send inquiry”.
              </p>
              <h2>Why these details are requested</h2>
              <p>
                The details help Marici understand and respond to your request.
                The inquiry consent does not subscribe you to marketing.
              </p>
              <h2>Tracking and browser storage</h2>
              <p>
                This website does not load analytics, advertising scripts or
                third-party booking embeds. Interactive answers and filters are
                held temporarily in the page. See the{" "}
                <Link href="/cookie-policy">
                  cookie and browser storage notice
                </Link>
                .
              </p>
              <h2>Privacy questions</h2>
              <p>
                Contact <a href="mailto:info@marici.io">info@marici.io</a> with
                a question about an inquiry or a request concerning your
                information. Please identify the inquiry so the team can locate
                it.
              </p>
            </>
          ) : slug === "cookie-policy" ? (
            <>
              <h2>Optional tracking is off</h2>
              <p>
                No analytics or advertising cookies are set by this website. No
                external tracking scripts or embedded scheduling tools are
                loaded.
              </p>
              <h2>Interactive features</h2>
              <p>
                The story filters and self-assessment use temporary page state.
                Refreshing the page resets them. Inquiry text stays in the page
                while you prepare an email draft.
              </p>
              <h2>External links</h2>
              <p>
                Sister-brand websites, your email provider and any linked
                booking service have their own privacy and storage practices.
                Their policies apply when you visit them.
              </p>
              <h2>Questions</h2>
              <p>
                Email <a href="mailto:info@marici.io">info@marici.io</a> if you
                have a question about how this website works.
              </p>
            </>
          ) : (
            <>
              <h2>About this website</h2>
              <p>
                This website introduces Marici’s engineering approach and
                selected historical projects. Project examples describe the work
                discussed in their source material. They do not promise the same
                result for another engagement.
              </p>
              <h2>Discussing services</h2>
              <p>
                An inquiry or self-assessment does not establish a services
                agreement. Scope, fees, responsibilities, confidentiality and
                intellectual property should be agreed separately before work
                begins.
              </p>
              <h2>Website materials</h2>
              <p>
                Marici’s brand assets and project materials are presented to
                explain the business. Please contact Marici before reusing them.
                Third-party names and trademarks belong to their respective
                owners.
              </p>
              <h2>External websites</h2>
              <p>
                Links to other businesses and services are provided for context.
                Those websites are operated independently.
              </p>
              <h2>Contact</h2>
              <p>
                For questions, email{" "}
                <a href="mailto:info@marici.io">info@marici.io</a>.
              </p>
            </>
          )}
        </div>
      </section>
    </>
  );
}
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!pages[slug]) notFound();
  if (slug === "remote-development") return <Remote />;
  if (slug === "growth-engine") return <Growth />;
  if (slug in capabilities)
    return <Capability slug={slug as keyof typeof capabilities} />;
  if (slug === "about-marici") return <About />;
  if (slug === "the-helios-group") return <Group />;
  if (slug === "devops-assessment") return <DevOps />;
  if (slug === "connect-with-us") return <Contact />;
  if (slug === "thank-you-for-your-interest")
    return (
      <>
        <PageHero
          crumb="Next steps"
          title="Keep the conversation going."
          description="If you sent an inquiry through this website, the Marici team will use the details you provided to continue the conversation."
        >
          <ButtonLink href="/customer-stories">Explore our work</ButtonLink>
          <ButtonLink href="/remote-development" secondary>
            Explore remote development
          </ButtonLink>
        </PageHero>
        <section className="section">
          <div className="container legal-copy">
            <h2>Prefer to reach us directly?</h2>
            <p>
              You can email <a href="mailto:info@marici.io">info@marici.io</a>.
              If you prepared an email draft, remember to send it from your
              email app.
            </p>
          </div>
        </section>
      </>
    );
  return <Legal slug={slug} />;
}
