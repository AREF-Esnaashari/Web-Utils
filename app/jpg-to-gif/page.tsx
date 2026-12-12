import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("jpg-to-gif");

export default function Page() {
    return <CatalogToolPage slug="jpg-to-gif" />;
}
