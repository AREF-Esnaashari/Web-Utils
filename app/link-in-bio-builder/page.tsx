import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("link-in-bio-builder");

export default function Page() {
    return <CatalogToolPage slug="link-in-bio-builder" />;
}
