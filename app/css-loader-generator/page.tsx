import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("css-loader-generator");

export default function Page() {
    return <CatalogToolPage slug="css-loader-generator" />;
}
