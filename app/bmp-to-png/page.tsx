import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("bmp-to-png");

export default function Page() {
    return <CatalogToolPage slug="bmp-to-png" />;
}
