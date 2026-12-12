import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("svg-to-jpg");

export default function Page() {
    return <CatalogToolPage slug="svg-to-jpg" />;
}
