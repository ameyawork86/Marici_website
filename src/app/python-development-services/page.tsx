import { CapabilityPage } from "@/components/sections/capability-page";
import { capabilities } from "@/content/capabilities";
import { pageMetadata } from "@/lib/metadata";

const page = capabilities["python-development-services"];

export const metadata = pageMetadata(page.name, page.description, "/python-development-services");

export default function Page() {
  return <CapabilityPage page={page} />;
}
