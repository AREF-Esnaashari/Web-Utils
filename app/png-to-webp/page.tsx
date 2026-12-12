import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("png-to-webp");

export default function Page() {
    return <CatalogToolPage slug="png-to-webp" />;
}
