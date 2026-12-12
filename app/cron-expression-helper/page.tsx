import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("cron-expression-helper");

export default function Page() {
    return <CatalogToolPage slug="cron-expression-helper" />;
}
