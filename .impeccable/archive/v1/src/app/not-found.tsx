import { ButtonLink } from "@/components/blocks";
export default function NotFound() {
  return (
    <section className="not-found">
      <div className="container">
        <h1>A small detour.</h1>
        <p>
          We couldn’t find that page. Let’s get you back to something useful.
        </p>
        <div className="hero-actions">
          <ButtonLink href="/">Back to Marici</ButtonLink>
          <ButtonLink href="/customer-stories" secondary>
            Explore our work
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
