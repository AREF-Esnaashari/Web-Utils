import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("facebook-cover-image");

export default function Page() {
    return <CatalogToolPage slug="facebook-cover-image" />;
}
