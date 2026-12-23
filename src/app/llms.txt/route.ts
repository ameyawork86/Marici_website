import { capabilities } from "@/content/capabilities";
import { addressLine, companyInfo, groupBrands, services } from "@/content/site";
import { stories } from "@/content/stories";
import { siteUrl } from "@/lib/metadata";

export const dynamic = "force-static";

/** llms.txt: a plain summary of the site for AI answer engines, built from the same content as the pages. */
export function GET() {
  const url = (path: string) => `${siteUrl}${path}`;
  const body = `# ${companyInfo.name}

> ${companyInfo.legalName} is a software development company in Seattle, Washington, and part of the Helios Group. It provides offshore development centers, staff augmentation, AI development and cloud services to companies in the United States and Canada. Clients sign with a US company and work with a US lead; engineers work from the Helios Group's engineering center in Vadodara, India.

## Facts
- Address: ${addressLine}
- Phone: ${companyInfo.phone}
- Email: ${companyInfo.email}
- Markets: United States and Canada
- Helios Group: founded 2006 in Vadodara, India; 200+ engineers and specialists; companies in the US, India, the Netherlands, Finland and Switzerland
- Teams start in as little as 3 weeks
- Clients interview and approve every engineer; clients own all code and IP

## Services
${services.map((s) => `- [${s.title}](${url(`/${s.slug}`)}): ${s.description}`).join("\n")}

## AI services
${capabilities["ai-development"].items.map((i) => `- ${i.title}: ${i.text}`).join("\n")}

## Customer stories
${stories.map((s) => `- [${s.title}](${url(`/customer-stories/${s.slug}`)}): ${s.description}`).join("\n")}

## Helios Group
${groupBrands.map((b) => `- [${b.name}](${b.url}): ${b.description}`).join("\n")}

## Contact
- [Connect with us](${url("/connect-with-us")})
`;
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
