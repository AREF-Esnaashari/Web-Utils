import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("dashed-border-generator");

export default function Page() {
    return <CatalogToolPage slug="dashed-border-generator" />;
}
