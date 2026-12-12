import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("css-grid-generator");

export default function Page() {
    return <CatalogToolPage slug="css-grid-generator" />;
}
