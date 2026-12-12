import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("webcam-photo");

export default function Page() {
    return <CatalogToolPage slug="webcam-photo" />;
}
