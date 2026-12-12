import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("markdown-table-generator");

export default function Page() {
    return <CatalogToolPage slug="markdown-table-generator" />;
}
