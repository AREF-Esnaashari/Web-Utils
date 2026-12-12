import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("cursive-text-generator");

export default function Page() {
    return <CatalogToolPage slug="cursive-text-generator" />;
}
