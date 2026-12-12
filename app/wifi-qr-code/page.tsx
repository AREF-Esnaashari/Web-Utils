import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("wifi-qr-code");

export default function Page() {
    return <CatalogToolPage slug="wifi-qr-code" />;
}
