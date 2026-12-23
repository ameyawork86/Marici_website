import { Arrow } from "@helios/ui";
import { CardDeal, type DealCard } from "@/components/ui/card-deal";
import { services } from "@/content/site";

/*
 * "What we do" on the home page: the six services dealt into a grid as you scroll, in Marici's colours.
 * A charcoal band, a coral sunrise blooming from below as the cards land, coral light filling each card
 * in flight, and a foot that fades into the white section after it.
 * Card copy is coloured through --deal-* so the light-filled copy gets ink type on coral.
 */
const cards: DealCard[] = services.map((service, index) => ({
  label: `${service.title}: ${service.line}`,
  href: `/${service.slug}`,
  content: (
    <div className="deal-card">
      <div className="deal-card__top">
        <span className="deal-card__num tabular">{String(index + 1).padStart(2, "0")}</span>
        <span className="deal-card__go">
          <Arrow diagonal />
        </span>
      </div>
      <div className="deal-card__body">
        <span className="deal-card__title">{service.title}</span>
        <span className="deal-card__line">{service.line}</span>
      </div>
    </div>
  ),
}));

export function ServicesDeal() {
  return (
    <CardDeal
      id="what-we-do"
      aria-labelledby="services-title"
      className="services-deal"
      cards={cards}
      columns={3}
      aspect={0.7}
      radius={24}
      length={4}
      tint="var(--color-brand)"
      tintInk="var(--color-ink)"
      shade="var(--color-dark)"
      indexLabel="Services"
    >
      <div className="card-deal__layer services-deal__night" />
      <div className="services-deal__bloom">
        <div className="card-deal__layer services-deal__bloom-fill" />
      </div>
      <div className="services-deal__foot" />
      <div className="services-deal__intro">
        <h2 id="services-title">From your next idea to your next release.</h2>
        <p>Six ways to add engineering capacity, add AI, shape a product or fix the way it ships.</p>
      </div>
    </CardDeal>
  );
}
