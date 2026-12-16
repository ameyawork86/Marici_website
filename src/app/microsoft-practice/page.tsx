import { CapabilityPage } from "@/components/sections/capability-page";
import { capabilities } from "@/content/capabilities";
import { pageMetadata } from "@/lib/metadata";

const page = capabilities["microsoft-practice"];

export const metadata = pageMetadata(page.name, page.description, "/microsoft-practice");

export default function Page() {
  return <CapabilityPage page={page} />;
}
