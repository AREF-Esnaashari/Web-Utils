import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("key-pair-generator");

export default function Page() {
    return <CatalogToolPage slug="key-pair-generator" />;
}
