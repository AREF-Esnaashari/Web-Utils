import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("jwk-pem-converter");

export default function Page() {
    return <CatalogToolPage slug="jwk-pem-converter" />;
}
