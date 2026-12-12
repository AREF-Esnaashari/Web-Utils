import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("yaml-json-converter");

export default function Page() {
    return <CatalogToolPage slug="yaml-json-converter" />;
}
