import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("css-pattern-generator");

export default function Page() {
    return <CatalogToolPage slug="css-pattern-generator" />;
}
