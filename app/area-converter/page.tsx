import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("area-converter");

export default function Page() {
    return <CatalogToolPage slug="area-converter" />;
}
