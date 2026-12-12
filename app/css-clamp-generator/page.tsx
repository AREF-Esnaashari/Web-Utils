import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("css-clamp-generator");

export default function Page() {
    return <CatalogToolPage slug="css-clamp-generator" />;
}
