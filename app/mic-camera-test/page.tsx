import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("mic-camera-test");

export default function Page() {
    return <CatalogToolPage slug="mic-camera-test" />;
}
