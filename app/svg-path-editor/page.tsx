import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("svg-path-editor");

export default function Page() {
    return <CatalogToolPage slug="svg-path-editor" />;
}
