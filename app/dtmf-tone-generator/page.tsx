import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("dtmf-tone-generator");

export default function Page() {
    return <CatalogToolPage slug="dtmf-tone-generator" />;
}
