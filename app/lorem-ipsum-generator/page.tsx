import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("lorem-ipsum-generator");

export default function Page() {
    return <CatalogToolPage slug="lorem-ipsum-generator" />;
}
