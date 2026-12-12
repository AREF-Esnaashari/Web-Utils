import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("photo-to-sketch");

export default function Page() {
    return <CatalogToolPage slug="photo-to-sketch" />;
}
