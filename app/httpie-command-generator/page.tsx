import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("httpie-command-generator");

export default function Page() {
    return <CatalogToolPage slug="httpie-command-generator" />;
}
