import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("border-radius-generator");

export default function Page() {
    return <CatalogToolPage slug="border-radius-generator" />;
}
