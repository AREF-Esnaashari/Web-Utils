import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("regex-escape");

export default function Page() {
    return <CatalogToolPage slug="regex-escape" />;
}
