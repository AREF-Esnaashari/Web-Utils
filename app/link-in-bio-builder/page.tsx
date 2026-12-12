import { LinkInBioBuilderPage } from "@/components/tools/link-in-bio-builder";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("link-in-bio-builder");

export default function Page() {
    return <LinkInBioBuilderPage />;
}
