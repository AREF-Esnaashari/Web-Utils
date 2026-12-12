import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("instagram-carousel-splitter");

export default function Page() {
    return <CatalogToolPage slug="instagram-carousel-splitter" />;
}
