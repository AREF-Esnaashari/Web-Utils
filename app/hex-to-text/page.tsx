import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("hex-to-text");

export default function Page() {
    return <CatalogToolPage slug="hex-to-text" />;
}
