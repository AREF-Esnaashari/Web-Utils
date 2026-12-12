import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("sip-calculator");

export default function Page() {
    return <CatalogToolPage slug="sip-calculator" />;
}
