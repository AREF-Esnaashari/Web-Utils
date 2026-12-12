import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("svg-optimizer");

export default function Page() {
    return <CatalogToolPage slug="svg-optimizer" />;
}
