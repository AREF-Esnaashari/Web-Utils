import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("checksum-file-tool");

export default function Page() {
    return <CatalogToolPage slug="checksum-file-tool" />;
}
