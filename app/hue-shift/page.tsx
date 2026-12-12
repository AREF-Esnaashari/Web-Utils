import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("hue-shift");

export default function Page() {
    return <CatalogToolPage slug="hue-shift" />;
}
