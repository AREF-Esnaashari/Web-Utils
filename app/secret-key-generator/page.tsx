import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("secret-key-generator");

export default function Page() {
    return <CatalogToolPage slug="secret-key-generator" />;
}
