import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("html-to-jsx");

export default function Page() {
    return <CatalogToolPage slug="html-to-jsx" />;
}
