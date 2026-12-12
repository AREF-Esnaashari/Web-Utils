import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("rich-text-to-markdown");

export default function Page() {
    return <CatalogToolPage slug="rich-text-to-markdown" />;
}
