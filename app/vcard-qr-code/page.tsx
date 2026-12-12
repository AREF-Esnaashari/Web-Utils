import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("vcard-qr-code");

export default function Page() {
    return <CatalogToolPage slug="vcard-qr-code" />;
}
