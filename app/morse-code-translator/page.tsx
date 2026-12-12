import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("morse-code-translator");

export default function Page() {
    return <CatalogToolPage slug="morse-code-translator" />;
}
