import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("contrast-checker");

export default function Page() {
    return <CatalogToolPage slug="contrast-checker" />;
}
