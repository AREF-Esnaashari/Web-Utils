import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("file-splitter-joiner");

export default function Page() {
    return <CatalogToolPage slug="file-splitter-joiner" />;
}
