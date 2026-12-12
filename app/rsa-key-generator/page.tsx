import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("rsa-key-generator");

export default function Page() {
    return <CatalogToolPage slug="rsa-key-generator" />;
}
