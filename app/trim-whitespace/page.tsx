import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("trim-whitespace");

export default function Page() {
    return <CatalogToolPage slug="trim-whitespace" />;
}
