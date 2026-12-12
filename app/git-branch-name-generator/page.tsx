import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("git-branch-name-generator");

export default function Page() {
    return <CatalogToolPage slug="git-branch-name-generator" />;
}
