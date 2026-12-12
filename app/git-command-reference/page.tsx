import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("git-command-reference");

export default function Page() {
    return <CatalogToolPage slug="git-command-reference" />;
}
