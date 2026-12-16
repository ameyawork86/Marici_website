import { LegalPage } from "@/components/sections/legal-page";
import { pageMetadata } from "@/lib/metadata";

const description = "Learn about essential storage and the absence of optional tracking on this website.";
export const metadata = pageMetadata("Cookies & browser storage", description, "/cookie-policy");

export default function Cookies() {
  return (
    <LegalPage title="Cookies & browser storage" lead={description}>
      <h2>Optional tracking is off</h2>
      <p>
        No analytics or advertising cookies are set by this website. No external tracking scripts or embedded scheduling tools are
        loaded.
      </p>
      <h2>Interactive features</h2>
      <p>
        The story filters and self-assessment use temporary page state. Refreshing the page resets them. Inquiry text stays in the
        page while you prepare an email draft.
      </p>
      <h2>External links and images</h2>
      <p>
        Sister-brand websites, your email provider and any linked booking service have their own privacy and storage practices.
        Their policies apply when you visit them. Stand-in photographs load from the Unsplash image service.
      </p>
      <h2>Questions</h2>
      <p>
        Email <a href="mailto:info@marici.io">info@marici.io</a> if you have a question about how this website works.
      </p>
    </LegalPage>
  );
}
