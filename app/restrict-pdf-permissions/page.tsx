import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("restrict-pdf-permissions");

export default function Page() {
    return <CatalogToolPage slug="restrict-pdf-permissions" />;
}
