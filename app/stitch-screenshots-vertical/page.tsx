import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("stitch-screenshots-vertical");

export default function Page() {
    return <CatalogToolPage slug="stitch-screenshots-vertical" />;
}
