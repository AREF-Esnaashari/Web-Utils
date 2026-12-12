import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("heic-to-jpg");

export default function Page() {
    return <CatalogToolPage slug="heic-to-jpg" />;
}
