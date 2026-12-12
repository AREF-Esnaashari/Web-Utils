import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("italic-text-generator");

export default function Page() {
    return <CatalogToolPage slug="italic-text-generator" />;
}
