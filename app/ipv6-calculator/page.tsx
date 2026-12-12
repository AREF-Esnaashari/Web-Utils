import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("ipv6-calculator");

export default function Page() {
    return <CatalogToolPage slug="ipv6-calculator" />;
}
