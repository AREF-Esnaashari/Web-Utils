import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("polaroid-frame-maker");

export default function Page() {
    return <CatalogToolPage slug="polaroid-frame-maker" />;
}
