import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("find-and-replace");

export default function Page() {
    return <CatalogToolPage slug="find-and-replace" />;
}
