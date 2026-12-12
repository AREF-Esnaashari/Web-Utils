import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("argon2-hash");

export default function Page() {
    return <CatalogToolPage slug="argon2-hash" />;
}
