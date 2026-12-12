import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("nanoid-generator");

export default function Page() {
    return <CatalogToolPage slug="nanoid-generator" />;
}
