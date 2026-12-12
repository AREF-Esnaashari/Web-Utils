import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("regex-match-extractor");

export default function Page() {
    return <CatalogToolPage slug="regex-match-extractor" />;
}
