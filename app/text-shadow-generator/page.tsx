import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("text-shadow-generator");

export default function Page() {
    return <CatalogToolPage slug="text-shadow-generator" />;
}
