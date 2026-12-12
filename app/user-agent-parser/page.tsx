import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("user-agent-parser");

export default function Page() {
    return <CatalogToolPage slug="user-agent-parser" />;
}
