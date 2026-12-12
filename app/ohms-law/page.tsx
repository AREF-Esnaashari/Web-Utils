import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("ohms-law");

export default function Page() {
    return <CatalogToolPage slug="ohms-law" />;
}
