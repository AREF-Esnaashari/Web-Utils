import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("webcam-recorder");

export default function Page() {
    return <CatalogToolPage slug="webcam-recorder" />;
}
