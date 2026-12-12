import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pomodoro-timer");

export default function Page() {
    return <CatalogToolPage slug="pomodoro-timer" />;
}
