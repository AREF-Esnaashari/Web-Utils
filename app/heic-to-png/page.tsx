import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("heic-to-png");

export default function Page() {
    return <CatalogToolPage slug="heic-to-png" />;
}
