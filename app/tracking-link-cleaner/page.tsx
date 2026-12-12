import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("tracking-link-cleaner");

export default function Page() {
    return <CatalogToolPage slug="tracking-link-cleaner" />;
}
