import type { Metadata } from "next";
import localFont from "next/font/local";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { SiteBehaviour } from "@/components/layout/site-behaviour";
import { safeJsonLd } from "@helios/seo";
import { siteUrl } from "@/lib/metadata";
import { companyInfo } from "@/content/site";
import "@helios/brand-tokens/marici.css";
import "@/styles/index.css";
// Poppins for every text on the site (group decision, December 2026), served locally.
const poppins = localFont({
  src: [
    { path: "../../public/fonts/poppins-400.woff2", weight: "400" },
    { path: "../../public/fonts/poppins-500.woff2", weight: "500" },
    { path: "../../public/fonts/poppins-600.woff2", weight: "600" },
    { path: "../../public/fonts/poppins-700.woff2", weight: "700" },
  ],
  variable: "--font-poppins",
  display: "swap",
});
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Marici | Offshore Development Center for US Companies",
    template: "%s | Marici",
  },
  description:
    "A Seattle software company with a dedicated engineering team in India and a US lead. AI, cloud and custom software. US contract, real time zone overlap.",
  icons: { icon: "/brand/favicon.png", apple: "/brand/favicon.png" },
  robots: {
    index: process.env.SITE_INDEXABLE === "true",
    follow: process.env.SITE_INDEXABLE === "true",
  },
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={poppins.variable}>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <SiteBehaviour />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: safeJsonLd({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: companyInfo.name,
              legalName: companyInfo.legalName,
              url: siteUrl,
              logo: `${siteUrl}/brand/marici-logo.png`,
              email: companyInfo.email,
              telephone: companyInfo.phoneE164,
              address: {
                "@type": "PostalAddress",
                streetAddress: companyInfo.street,
                addressLocality: companyInfo.city,
                addressRegion: companyInfo.regionCode,
                postalCode: companyInfo.postalCode,
                addressCountry: companyInfo.country,
              },
              areaServed: [
                { "@type": "Country", name: "United States" },
                { "@type": "Country", name: "Canada" },
              ],
              parentOrganization: {
                "@type": "Organization",
                name: "Helios Solutions",
                url: "https://www.heliossolutions.co/",
                foundingDate: "2006",
              },
              knowsAbout: [
                "Offshore development center",
                "Staff augmentation",
                "AI consulting",
                "AI integration",
                "Custom AI solutions",
                "AI agents",
                "Cloud and DevOps",
                "Custom software development",
              ],
              description:
                "Marici Technology Solutions is a Seattle software company in the Helios Group. It runs offshore development centers, staff augmentation, AI development and cloud services for companies in the United States and Canada.",
            }),
          }}
        />
      </body>
    </html>
  );
}
