import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("certificate-decoder");

export default function Page() {
    return <CatalogToolPage slug="certificate-decoder" />;
}
