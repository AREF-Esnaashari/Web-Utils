import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("ssh-key-fingerprint");

export default function Page() {
    return <CatalogToolPage slug="ssh-key-fingerprint" />;
}
