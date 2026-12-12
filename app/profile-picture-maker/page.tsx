import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("profile-picture-maker");

export default function Page() {
    return <CatalogToolPage slug="profile-picture-maker" />;
}
