import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("px-rem-em-converter");

export default function Page() {
    return <CatalogToolPage slug="px-rem-em-converter" />;
}
