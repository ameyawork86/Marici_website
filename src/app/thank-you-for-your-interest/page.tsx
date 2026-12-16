import { ButtonLink } from "@/components/ui/button";
import { PageHero } from "@/components/sections/page-hero";
import { pageMetadata } from "@/lib/metadata";

export const metadata = {
  ...pageMetadata(
    "Keep the conversation going",
    "Explore Marici’s work and remote engineering approach while planning your next step.",
    "/thank-you-for-your-interest",
  ),
  robots: { index: false, follow: false },
};

export default function ThankYou() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Next steps" }]}
        title="Keep the conversation going."
        lead="If you sent an inquiry through this website, the Marici team will use the details you provided to continue the conversation."
      >
        <ButtonLink href="/customer-stories">Explore our work</ButtonLink>
        <ButtonLink href="/remote-development" variant="outline">
          Explore remote development
        </ButtonLink>
      </PageHero>
      <section className="section section--tight">
        <div className="container legal">
          <h2>Prefer to reach us directly?</h2>
          <p>
            You can email <a href="mailto:info@marici.io">info@marici.io</a>. If you prepared an email draft, remember to send it from
            your email app.
          </p>
        </div>
      </section>
    </>
  );
}
