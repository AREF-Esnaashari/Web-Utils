import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("sentence-case");

export default function Page() {
    return <CatalogToolPage slug="sentence-case" />;
}
