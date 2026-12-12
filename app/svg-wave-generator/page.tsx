import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("svg-wave-generator");

export default function Page() {
    return <CatalogToolPage slug="svg-wave-generator" />;
}
