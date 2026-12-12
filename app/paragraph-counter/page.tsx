import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("paragraph-counter");

export default function Page() {
    return <CatalogToolPage slug="paragraph-counter" />;
}
