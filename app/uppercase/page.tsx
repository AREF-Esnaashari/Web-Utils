import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("uppercase");

export default function Page() {
    return <CatalogToolPage slug="uppercase" />;
}
