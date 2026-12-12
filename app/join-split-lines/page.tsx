import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("join-split-lines");

export default function Page() {
    return <CatalogToolPage slug="join-split-lines" />;
}
