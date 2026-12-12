import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("dummy-file-generator");

export default function Page() {
    return <CatalogToolPage slug="dummy-file-generator" />;
}
