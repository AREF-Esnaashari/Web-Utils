import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("mime-type-lookup");

export default function Page() {
    return <CatalogToolPage slug="mime-type-lookup" />;
}
