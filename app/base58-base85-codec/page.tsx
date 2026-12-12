import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("base58-base85-codec");

export default function Page() {
    return <CatalogToolPage slug="base58-base85-codec" />;
}
