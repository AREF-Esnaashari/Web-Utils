import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("type-scale-generator");

export default function Page() {
    return <CatalogToolPage slug="type-scale-generator" />;
}
