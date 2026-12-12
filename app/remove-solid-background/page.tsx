import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("remove-solid-background");

export default function Page() {
    return <CatalogToolPage slug="remove-solid-background" />;
}
