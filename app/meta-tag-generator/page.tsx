import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("meta-tag-generator");

export default function Page() {
    return <CatalogToolPage slug="meta-tag-generator" />;
}
