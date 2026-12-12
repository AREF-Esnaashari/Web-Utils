import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("gradient-text-generator");

export default function Page() {
    return <CatalogToolPage slug="gradient-text-generator" />;
}
