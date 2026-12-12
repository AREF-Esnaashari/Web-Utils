import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("resize-pdf-to-a4");

export default function Page() {
    return <CatalogToolPage slug="resize-pdf-to-a4" />;
}
