import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("speed-converter");

export default function Page() {
    return <CatalogToolPage slug="speed-converter" />;
}
