import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("strip-html-tags");

export default function Page() {
    return <CatalogToolPage slug="strip-html-tags" />;
}
