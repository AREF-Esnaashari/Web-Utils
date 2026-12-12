import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("javascript-minifier");

export default function Page() {
    return <CatalogToolPage slug="javascript-minifier" />;
}
