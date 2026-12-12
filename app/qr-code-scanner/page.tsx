import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("qr-code-scanner");

export default function Page() {
    return <CatalogToolPage slug="qr-code-scanner" />;
}
