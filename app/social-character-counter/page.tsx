import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("social-character-counter");

export default function Page() {
    return <CatalogToolPage slug="social-character-counter" />;
}
