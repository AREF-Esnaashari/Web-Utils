import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("image-to-svg-tracer");

export default function Page() {
    return <CatalogToolPage slug="image-to-svg-tracer" />;
}
