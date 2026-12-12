import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("social-image-maker");

export default function Page() {
    return <CatalogToolPage slug="social-image-maker" />;
}
