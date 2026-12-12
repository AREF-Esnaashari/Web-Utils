import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("line-ending-converter");

export default function Page() {
    return <CatalogToolPage slug="line-ending-converter" />;
}
