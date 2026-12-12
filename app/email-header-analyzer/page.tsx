import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("email-header-analyzer");

export default function Page() {
    return <CatalogToolPage slug="email-header-analyzer" />;
}
