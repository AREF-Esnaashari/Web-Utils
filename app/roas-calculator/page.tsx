import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("roas-calculator");

export default function Page() {
    return <CatalogToolPage slug="roas-calculator" />;
}
