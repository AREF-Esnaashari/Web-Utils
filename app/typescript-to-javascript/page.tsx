import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("typescript-to-javascript");

export default function Page() {
    return <CatalogToolPage slug="typescript-to-javascript" />;
}
