import { BrowserInfoPage } from "@/components/tools/browser-info";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("browser-info");

export default function Page() {
    return <BrowserInfoPage />;
}
