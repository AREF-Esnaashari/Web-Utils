import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("line-break-formatter");

export default function Page() {
    return <CatalogToolPage slug="line-break-formatter" />;
}
