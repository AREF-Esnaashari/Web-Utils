import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("passport-photo-maker");

export default function Page() {
    return <CatalogToolPage slug="passport-photo-maker" />;
}
