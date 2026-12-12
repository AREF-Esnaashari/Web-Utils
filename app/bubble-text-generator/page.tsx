import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("bubble-text-generator");

export default function Page() {
    return <CatalogToolPage slug="bubble-text-generator" />;
}
