import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("font-pairing");

export default function Page() {
    return <CatalogToolPage slug="font-pairing" />;
}
