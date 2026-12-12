import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("jpg-to-webp");

export default function Page() {
    return <CatalogToolPage slug="jpg-to-webp" />;
}
