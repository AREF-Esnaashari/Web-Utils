import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("add-text-to-video");

export default function Page() {
    return <CatalogToolPage slug="add-text-to-video" />;
}
