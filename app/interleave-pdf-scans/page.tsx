import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("interleave-pdf-scans");

export default function Page() {
    return <CatalogToolPage slug="interleave-pdf-scans" />;
}
