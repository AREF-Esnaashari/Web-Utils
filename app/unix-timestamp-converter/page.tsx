import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("unix-timestamp-converter");

export default function Page() {
    return <CatalogToolPage slug="unix-timestamp-converter" />;
}
