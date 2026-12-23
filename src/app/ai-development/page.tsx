import { CapabilityPage } from "@/components/sections/capability-page";
import { capabilities } from "@/content/capabilities";
import { pageMetadata } from "@/lib/metadata";

const page = capabilities["ai-development"];

export const metadata = pageMetadata(page.name, page.description, "/ai-development");

export default function Page() {
  return <CapabilityPage page={page} />;
}
