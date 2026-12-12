import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("normalize-audio");

export default function Page() {
    return <CatalogToolPage slug="normalize-audio" />;
}
