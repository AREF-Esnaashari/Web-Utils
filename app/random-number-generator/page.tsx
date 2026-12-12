import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("random-number-generator");

export default function Page() {
    return <CatalogToolPage slug="random-number-generator" />;
}
