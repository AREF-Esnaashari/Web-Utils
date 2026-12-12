import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("csv-random-sample");

export default function Page() {
    return <CatalogToolPage slug="csv-random-sample" />;
}
