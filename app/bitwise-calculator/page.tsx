import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("bitwise-calculator");

export default function Page() {
    return <CatalogToolPage slug="bitwise-calculator" />;
}
