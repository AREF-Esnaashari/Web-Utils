import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("color-temperature-converter");

export default function Page() {
    return <CatalogToolPage slug="color-temperature-converter" />;
}
