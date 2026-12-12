import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("change-pdf-password");

export default function Page() {
    return <CatalogToolPage slug="change-pdf-password" />;
}
