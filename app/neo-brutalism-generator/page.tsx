import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("neo-brutalism-generator");

export default function Page() {
    return <CatalogToolPage slug="neo-brutalism-generator" />;
}
