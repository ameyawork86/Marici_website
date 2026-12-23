import Link from "next/link";
import { Arrow } from "@helios/ui";
import { addressLine, companyInfo, groupBrands, services } from "@/content/site";
import { FooterRidges } from "./footer-ridges";

const company = [
  { label: "About Marici", href: "/about-marici" },
  { label: "Customer stories", href: "/customer-stories" },
  { label: "Insights", href: "/insights" },
  { label: "The Helios Group", href: "/the-helios-group" },
  { label: "Connect with us", href: "/connect-with-us" },
];

const legal = [
  { label: "Privacy notice", href: "/privacy-policy" },
  { label: "Cookies", href: "/cookie-policy" },
  { label: "Website terms", href: "/terms" },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__top">
        <div className="site-footer__lede">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/marici-logo-white.png" alt="Marici" width={162} height={36} />
          <h2>Distance is a detail. Good work isn’t.</h2>
          <a className="site-footer__email" href="mailto:info@marici.io">
            info@marici.io
            <Arrow diagonal />
          </a>
        </div>
        <div className="site-footer__cols">
          <div>
            <h3>What we do</h3>
            <ul>
              {services.map((service) => (
                <li key={service.slug}>
                  <Link href={`/${service.slug}`}>{service.title}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Company</h3>
            <ul>
              {company.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Across Helios</h3>
            <ul>
              {groupBrands.map((brand) => (
                <li key={brand.name}>
                  <a href={brand.url}>{brand.name}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="container site-footer__offices">
        <p>
          <strong>{companyInfo.legalName}</strong>
          {addressLine}
          <br />
          <a href={companyInfo.phoneHref}>{companyInfo.phone}</a>
        </p>
        <p>
          <strong>Part of the Helios Group</strong>
          Building software since 2006, with 200+ engineers and specialists in the US, India, the Netherlands, Finland and
          Switzerland.
        </p>
      </div>
      <div className="site-footer__ridges">
        <FooterRidges />
      </div>
      <div className="site-footer__base">
        <div className="container site-footer__base-inner">
          <p>© {new Date().getFullYear()} Marici. Part of the Helios Group.</p>
          <ul>
            {legal.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
