import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("stitch-images-horizontal");

export default function Page() {
    return <CatalogToolPage slug="stitch-images-horizontal" />;
}
