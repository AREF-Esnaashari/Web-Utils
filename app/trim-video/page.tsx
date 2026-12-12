import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("trim-video");

export default function Page() {
    return <CatalogToolPage slug="trim-video" />;
}
