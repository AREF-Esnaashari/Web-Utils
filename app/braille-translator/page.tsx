import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("braille-translator");

export default function Page() {
    return <CatalogToolPage slug="braille-translator" />;
}
