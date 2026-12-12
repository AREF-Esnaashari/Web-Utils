import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("text-encoding-converter");

export default function Page() {
    return <CatalogToolPage slug="text-encoding-converter" />;
}
