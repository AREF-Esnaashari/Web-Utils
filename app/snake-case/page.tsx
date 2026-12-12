import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("snake-case");

export default function Page() {
    return <CatalogToolPage slug="snake-case" />;
}
