import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("docx-to-markdown");

export default function Page() {
    return <CatalogToolPage slug="docx-to-markdown" />;
}
