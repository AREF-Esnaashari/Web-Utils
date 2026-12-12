import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("http-headers-reference");

export default function Page() {
    return <CatalogToolPage slug="http-headers-reference" />;
}
