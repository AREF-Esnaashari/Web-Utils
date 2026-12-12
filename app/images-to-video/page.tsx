import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("images-to-video");

export default function Page() {
    return <CatalogToolPage slug="images-to-video" />;
}
