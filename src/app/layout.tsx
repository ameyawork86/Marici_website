import type { Metadata } from "next";
import localFont from "next/font/local";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { SiteBehaviour } from "@/components/layout/site-behaviour";
import { safeJsonLd } from "@helios/seo";
import { siteUrl } from "@/lib/metadata";
import "@helios/brand-tokens/marici.css";
import "@/styles/index.css";
const poppins = localFont({
  src: [
    { path: "../../public/fonts/poppins-500.woff2", weight: "500" },
    { path: "../../public/fonts/poppins-600.woff2", weight: "600" },
    { path: "../../public/fonts/poppins-700.woff2", weight: "700" },
  ],
  variable: "--font-poppins",
  display: "swap",
});
const openSans = localFont({
  src: [
    { path: "../../public/fonts/open-sans-400.woff2", weight: "400" },
    { path: "../../public/fonts/open-sans-600.woff2", weight: "600" },
  ],
  variable: "--font-open-sans",
  display: "swap",
});
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Marici | Remote engineering teams that work on your clock",
    template: "%s | Marici",
  },
  description:
    "Remote-first software development, dedicated engineering teams and offshore development centres. Build your next chapter with Marici.",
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
    <html lang="en" className={`${poppins.variable} ${openSans.variable}`}>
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
              name: "Marici",
              url: siteUrl,
              logo: `${siteUrl}/brand/marici-logo.png`,
              email: "info@marici.io",
              description:
                "Remote-first software development and offshore development centre services.",
            }),
          }}
        />
      </body>
    </html>
  );
}
