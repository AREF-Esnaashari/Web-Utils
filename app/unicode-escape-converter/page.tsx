import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("unicode-escape-converter");

export default function Page() {
    return <CatalogToolPage slug="unicode-escape-converter" />;
}
