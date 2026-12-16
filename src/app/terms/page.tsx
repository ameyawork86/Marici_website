import { LegalPage } from "@/components/sections/legal-page";
import { pageMetadata } from "@/lib/metadata";

const description = "Information about using this website and discussing services with Marici.";
export const metadata = pageMetadata("Website terms", description, "/terms");

export default function Terms() {
  return (
    <LegalPage title="Website terms" lead={description}>
      <h2>About this website</h2>
      <p>
        This website introduces Marici’s engineering approach and selected historical projects. Project examples describe the work
        discussed in their source material. They do not promise the same result for another engagement.
      </p>
      <h2>Discussing services</h2>
      <p>
        An inquiry or self-assessment does not establish a services agreement. Scope, fees, responsibilities, confidentiality and
        intellectual property should be agreed separately before work begins.
      </p>
      <h2>Website materials</h2>
      <p>
        Marici’s brand assets and project materials are presented to explain the business. Please contact Marici before reusing
        them. Third-party names and trademarks belong to their respective owners.
      </p>
      <h2>External websites</h2>
      <p>Links to other businesses and services are provided for context. Those websites are operated independently.</p>
      <h2>Contact</h2>
      <p>
        For questions, email <a href="mailto:info@marici.io">info@marici.io</a>.
      </p>
    </LegalPage>
  );
}
