import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("css-gradient-generator");

export default function Page() {
    return <CatalogToolPage slug="css-gradient-generator" />;
}
