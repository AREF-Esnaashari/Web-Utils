import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("uuid-generator");

export default function Page() {
    return <CatalogToolPage slug="uuid-generator" />;
}
