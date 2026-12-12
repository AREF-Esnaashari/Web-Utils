import { UtmLinkBuilderPage } from "@/components/tools/utm-link-builder";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("utm-link-builder");

export default function Page() {
    return <UtmLinkBuilderPage />;
}
