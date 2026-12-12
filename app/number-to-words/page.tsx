import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("number-to-words");

export default function Page() {
    return <CatalogToolPage slug="number-to-words" />;
}
