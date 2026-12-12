import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("triangle-calculator");

export default function Page() {
    return <CatalogToolPage slug="triangle-calculator" />;
}
