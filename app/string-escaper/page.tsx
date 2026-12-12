import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("string-escaper");

export default function Page() {
    return <CatalogToolPage slug="string-escaper" />;
}
