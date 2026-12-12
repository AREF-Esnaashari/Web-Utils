import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("docx-to-pdf");

export default function Page() {
    return <CatalogToolPage slug="docx-to-pdf" />;
}
