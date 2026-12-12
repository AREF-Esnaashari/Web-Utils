import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("sitemap-xml-generator");

export default function Page() {
    return <CatalogToolPage slug="sitemap-xml-generator" />;
}
