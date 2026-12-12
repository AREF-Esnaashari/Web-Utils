import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("tone-generator");

export default function Page() {
    return <CatalogToolPage slug="tone-generator" />;
}
