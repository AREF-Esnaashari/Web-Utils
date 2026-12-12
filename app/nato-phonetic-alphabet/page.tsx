import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("nato-phonetic-alphabet");

export default function Page() {
    return <CatalogToolPage slug="nato-phonetic-alphabet" />;
}
