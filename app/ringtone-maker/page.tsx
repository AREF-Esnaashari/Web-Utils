import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("ringtone-maker");

export default function Page() {
    return <CatalogToolPage slug="ringtone-maker" />;
}
