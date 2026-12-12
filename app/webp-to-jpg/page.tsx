import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("webp-to-jpg");

export default function Page() {
    return <CatalogToolPage slug="webp-to-jpg" />;
}
