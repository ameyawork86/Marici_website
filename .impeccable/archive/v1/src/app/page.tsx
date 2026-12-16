import Link from "next/link";
import { Arrow, Faq, Icon } from "@helios/ui";
import {
  ButtonLink,
  CallToAction,
  Process,
  StoryCard,
} from "@/components/blocks";
import { EngagementModels } from "@/components/engagement-models";
import { stories } from "@/content/stories";
import { remoteFaq, services } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata(
  "Remote development, built around your team",
  "Great software has no borders. Remote-first engineering teams, offshore development centres and practical delivery expertise from Marici.",
);
export default function Home() {
  return (
    <>
      <section className="home-hero">
        <div className="container">
          <div className="home-hero-grid">
            <div className="hero-copy">
              <h1>
                Great software.
                <br />
                No borders.
              </h1>
              <p>
                Good people. Shared ambition. A remote engineering team that
                feels like your own.
              </p>
              <div className="hero-actions">
                <ButtonLink href="/connect-with-us">Build with us</ButtonLink>
                <Link className="text-link" href="/customer-stories">
                  See our work
                  <Arrow diagonal />
                </Link>
              </div>
            </div>
            <div
              className="connection-art"
              role="img"
              aria-label="Your team and Marici connected through people, process and shared delivery"
            >
              <div className="connection-ring" />
              <div className="ring-center">
                Different places.
                <br />
                One team.
              </div>
              <span className="orbit-label orbit-one">
                <i />
                Your people
              </span>
              <span className="orbit-label orbit-two">
                <i />
                Our engineers
              </span>
              <span className="orbit-label orbit-three">
                <i />
                Shared ownership
              </span>
              <svg
                className="orbit-lines"
                viewBox="0 0 500 500"
                aria-hidden="true"
              >
                <path d="M70 135 Q250 230 410 340M110 380 Q240 230 380 90" />
              </svg>
              <span className="connection-caption">
                Distance is a detail. Connection is the work.
              </span>
            </div>
          </div>
          <div className="hero-foot">
            <span>
              <span className="status-dot" />
              Remote-first, by design
            </span>
            <p>
              From a new idea to your next release.
              <br />
              We make distributed work, work.
            </p>
            <a href="#how-we-help" className="scroll-link">
              Meet Marici<span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </section>
      <section className="intro-section" id="how-we-help">
        <div className="container intro-grid">
          <h2>
            The right people.
            <br />
            The right way of working.
          </h2>
          <div>
            <p className="lead">
              Adding developers is the easy part. Bringing people together to
              build something that matters takes more.
            </p>
            <p>
              We help you build a remote team around your product, with clear
              ownership, thoughtful communication, and engineering that fits
              your business.
            </p>
            <Link className="text-link" href="/about-marici">
              Get to know Marici
              <Arrow diagonal />
            </Link>
          </div>
        </div>
      </section>
      <section className="services-section">
        <div className="container">
          <div className="section-heading">
            <h2>
              A little perspective.
              <br />A lot of possibility.
            </h2>
            <p>
              Wherever you are in your journey,
              <br />
              let’s find your next move.
            </p>
          </div>
          <div className="service-list">
            {services.map((service) => (
              <Link
                href={`/${service.slug}`}
                className="service-row"
                key={service.slug}
              >
                <span className="service-icon">
                  <Icon name={service.icon} size={30} />
                </span>
                <div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
                <Arrow diagonal />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="work-section">
        <div className="container">
          <div className="section-heading">
            <h2>
              Real challenges.
              <br />
              Thoughtful engineering.
            </h2>
            <Link className="text-link" href="/customer-stories">
              Explore customer stories
              <Arrow diagonal />
            </Link>
          </div>
          <div className="featured-stories">
            <StoryCard story={stories[0]} featured />
            <StoryCard story={stories[1]} featured />
          </div>
          <div className="work-note">
            <p>
              Different industries. The same belief:
              <br />
              the best solutions start with understanding.
            </p>
            <Link
              className="text-link"
              href="/customer-stories/magento-based-mobile-application"
            >
              See how we approached mobile commerce
              <Arrow diagonal />
            </Link>
          </div>
        </div>
      </section>
      <section className="models-section">
        <div className="container">
          <div className="section-heading">
            <h2>Remote isn’t one size fits all.</h2>
            <p>
              Your product. Your rhythm.
              <br />
              An engagement that fits.
            </p>
          </div>
          <EngagementModels />
        </div>
      </section>
      <section className="process-section">
        <div className="container">
          <div className="section-heading">
            <h2>
              From first conversation
              <br />
              to shared momentum.
            </h2>
            <p>
              Less guesswork.
              <br />
              More clarity at every step.
            </p>
          </div>
          <Process />
        </div>
      </section>
      <section className="capability-strip">
        <div className="container">
          <div>
            <h2>The skills behind the software.</h2>
            <p>
              Focused expertise, connected to a wider engineering ecosystem.
            </p>
          </div>
          <div>
            <Link href="/microsoft-practice">
              Microsoft practice
              <Arrow diagonal />
            </Link>
            <Link href="/python-development-services">
              Python & Django
              <Arrow diagonal />
            </Link>
            <Link href="/the-helios-group">
              Explore the Helios ecosystem
              <Arrow diagonal />
            </Link>
          </div>
        </div>
      </section>
      <section className="faq-section">
        <div className="container faq-grid">
          <div>
            <h2>
              A few things you
              <br />
              might be wondering.
            </h2>
            <p>Let’s make remote development a little less remote.</p>
          </div>
          <Faq items={remoteFaq.slice(0, 4)} />
        </div>
      </section>
      <CallToAction />
    </>
  );
}
