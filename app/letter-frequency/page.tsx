import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("letter-frequency");

export default function Page() {
    return <CatalogToolPage slug="letter-frequency" />;
}
