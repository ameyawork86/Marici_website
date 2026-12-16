import Link from "next/link";
import { LegalPage } from "@/components/sections/legal-page";
import { pageMetadata } from "@/lib/metadata";

const description = "How this Marici website handles inquiry details and essential browser storage.";
export const metadata = pageMetadata("Privacy notice", description, "/privacy-policy");

export default function Privacy() {
  return (
    <LegalPage title="Privacy notice" lead={description}>
      <h2>Information you choose to share</h2>
      <p>
        The inquiry form asks for a name, email address and a description of your request. Company details are optional. Please
        do not include sensitive personal information or confidential project materials in your first inquiry.
      </p>
      <h2>How an inquiry is sent</h2>
      <p>
        When the form offers “Prepare email inquiry”, it creates a draft for your own email app. The website does not submit that
        draft to Marici. You decide whether to send it. When direct submission is available, the form clearly labels the action
        “Send inquiry”.
      </p>
      <h2>Why these details are requested</h2>
      <p>The details help Marici understand and respond to your request. The inquiry consent does not subscribe you to marketing.</p>
      <h2>Tracking and browser storage</h2>
      <p>
        This website does not load analytics, advertising scripts or third-party booking embeds. Interactive answers and filters
        are held temporarily in the page. Stand-in photography is served from the Unsplash image service. See the{" "}
        <Link href="/cookie-policy">cookie and browser storage notice</Link>.
      </p>
      <h2>Privacy questions</h2>
      <p>
        Contact <a href="mailto:info@marici.io">info@marici.io</a> with a question about an inquiry or a request concerning your
        information. Please identify the inquiry so the team can locate it.
      </p>
    </LegalPage>
  );
}
