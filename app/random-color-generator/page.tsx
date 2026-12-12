import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("random-color-generator");

export default function Page() {
    return <CatalogToolPage slug="random-color-generator" />;
}
