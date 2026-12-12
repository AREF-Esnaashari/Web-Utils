import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("stereo-mono-converter");

export default function Page() {
    return <CatalogToolPage slug="stereo-mono-converter" />;
}
