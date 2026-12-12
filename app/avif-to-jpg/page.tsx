import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("avif-to-jpg");

export default function Page() {
    return <CatalogToolPage slug="avif-to-jpg" />;
}
