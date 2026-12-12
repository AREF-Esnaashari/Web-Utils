import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("big-number-calculator");

export default function Page() {
    return <CatalogToolPage slug="big-number-calculator" />;
}
