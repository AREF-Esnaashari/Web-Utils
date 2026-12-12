import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("signature-extractor");

export default function Page() {
    return <CatalogToolPage slug="signature-extractor" />;
}
