import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("bold-text-generator");

export default function Page() {
    return <CatalogToolPage slug="bold-text-generator" />;
}
