import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pixel-art-effect");

export default function Page() {
    return <CatalogToolPage slug="pixel-art-effect" />;
}
