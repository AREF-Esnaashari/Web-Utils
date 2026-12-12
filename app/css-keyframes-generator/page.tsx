import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("css-keyframes-generator");

export default function Page() {
    return <CatalogToolPage slug="css-keyframes-generator" />;
}
