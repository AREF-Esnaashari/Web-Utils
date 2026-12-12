import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("markup-calculator");

export default function Page() {
    return <CatalogToolPage slug="markup-calculator" />;
}
