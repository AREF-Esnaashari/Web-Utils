import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("nightcore-maker");

export default function Page() {
    return <CatalogToolPage slug="nightcore-maker" />;
}
