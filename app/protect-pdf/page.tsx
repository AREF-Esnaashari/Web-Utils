import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("protect-pdf");

export default function Page() {
    return <CatalogToolPage slug="protect-pdf" />;
}
