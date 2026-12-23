import { Suspense } from "react";
import { Arrow } from "@helios/ui";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { ContactForm } from "@/components/interactive/contact-form";
import { pageMetadata } from "@/lib/metadata";
import { addressLine, companyInfo } from "@/content/site";

export const metadata = pageMetadata(
  "Contact Marici in Seattle",
  "Contact Marici Technology Solutions, 1420 Terry Ave #502, Seattle. Call (206) 618-3647 or send your project brief and get a team proposal.",
  "/connect-with-us",
);

export default function Contact() {
  return (
    <section className="contact">
      <div className="container contact__grid">
        <div className="contact__intro">
          <Breadcrumbs items={[{ label: "Connect with us" }]} />
          <h1>Big things start with a conversation.</h1>
          <p className="lead">An idea to explore. A product to build. A better way of working. We’re listening.</p>
          <a href="mailto:info@marici.io" className="contact__email">
            info@marici.io
            <Arrow diagonal />
          </a>
          <address className="contact__address">
            <strong>{companyInfo.legalName}</strong>
            <br />
            {addressLine}
            <br />
            <a href={companyInfo.phoneHref}>{companyInfo.phone}</a>
          </address>
          <div className="contact__next">
            <h2>What happens next</h2>
            <ol>
              <li>
                <strong>We understand your goal.</strong>
                <span>A conversation about your product, priorities and the challenge behind them.</span>
              </li>
              <li>
                <strong>We shape a practical approach.</strong>
                <span>The right expertise, a clear scope and a way of working that fits.</span>
              </li>
              <li>
                <strong>We decide the next step together.</strong>
                <span>Shared expectations before any delivery commitment.</span>
              </li>
            </ol>
            <p className="small muted">Have something confidential? Ask us about an NDA before sharing sensitive details.</p>
          </div>
        </div>
        <div className="form-card">
          <Suspense fallback={<p>Loading the inquiry form…</p>}>
            <ContactForm connected={Boolean(process.env.MARICI_LEAD_API_URL)} />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
