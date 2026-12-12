import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("tsv-to-csv");

export default function Page() {
    return <CatalogToolPage slug="tsv-to-csv" />;
}
