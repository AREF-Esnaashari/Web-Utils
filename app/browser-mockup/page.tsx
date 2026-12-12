import { BrowserMockupPage } from "@/components/tools/browser-mockup";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("browser-mockup");

export default function Page() {
    return <BrowserMockupPage />;
}
