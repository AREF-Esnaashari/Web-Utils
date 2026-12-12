import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("word-wrap");

export default function Page() {
    return <CatalogToolPage slug="word-wrap" />;
}
