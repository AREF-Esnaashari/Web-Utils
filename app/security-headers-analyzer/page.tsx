import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("security-headers-analyzer");

export default function Page() {
    return <CatalogToolPage slug="security-headers-analyzer" />;
}
