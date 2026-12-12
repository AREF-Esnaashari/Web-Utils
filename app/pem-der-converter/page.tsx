import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pem-der-converter");

export default function Page() {
    return <CatalogToolPage slug="pem-der-converter" />;
}
