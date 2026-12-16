import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="not-found">
      <div className="container not-found__grid">
        <div className="not-found__copy">
          <h1>A small detour.</h1>
          <p className="lead">We couldn’t find that page. Let’s get you back to something useful.</p>
          <div className="button-row">
            <ButtonLink href="/">Back to Marici</ButtonLink>
            <ButtonLink href="/customer-stories" variant="outline">
              Explore our work
            </ButtonLink>
          </div>
        </div>
        <svg className="not-found__ring" viewBox="0 0 200 200" aria-hidden="true">
          <circle cx="100" cy="100" r="84" fill="none" stroke="var(--color-brand)" strokeWidth="22" strokeDasharray="470 528" strokeLinecap="round" transform="rotate(-60 100 100)" />
          <circle cx="100" cy="100" r="84" fill="none" stroke="var(--color-line)" strokeWidth="1.5" />
        </svg>
      </div>
    </section>
  );
}
