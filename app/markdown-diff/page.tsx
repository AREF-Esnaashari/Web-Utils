import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("markdown-diff");

export default function Page() {
    return <CatalogToolPage slug="markdown-diff" />;
}
