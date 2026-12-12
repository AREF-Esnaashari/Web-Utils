import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("color-blindness-simulator");

export default function Page() {
    return <CatalogToolPage slug="color-blindness-simulator" />;
}
