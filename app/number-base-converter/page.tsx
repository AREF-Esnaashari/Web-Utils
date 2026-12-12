import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("number-base-converter");

export default function Page() {
    return <CatalogToolPage slug="number-base-converter" />;
}
