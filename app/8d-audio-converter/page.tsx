import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("8d-audio-converter");

export default function Page() {
    return <CatalogToolPage slug="8d-audio-converter" />;
}
