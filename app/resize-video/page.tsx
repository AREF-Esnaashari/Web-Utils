import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("resize-video");

export default function Page() {
    return <CatalogToolPage slug="resize-video" />;
}
