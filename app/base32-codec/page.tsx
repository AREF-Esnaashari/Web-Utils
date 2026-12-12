import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("base32-codec");

export default function Page() {
    return <CatalogToolPage slug="base32-codec" />;
}
