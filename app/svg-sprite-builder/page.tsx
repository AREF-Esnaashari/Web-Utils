import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("svg-sprite-builder");

export default function Page() {
    return <CatalogToolPage slug="svg-sprite-builder" />;
}
