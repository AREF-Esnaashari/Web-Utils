import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("linkedin-banner-image");

export default function Page() {
    return <CatalogToolPage slug="linkedin-banner-image" />;
}
