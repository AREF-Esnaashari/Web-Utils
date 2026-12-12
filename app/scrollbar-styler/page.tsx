import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("scrollbar-styler");

export default function Page() {
    return <CatalogToolPage slug="scrollbar-styler" />;
}
