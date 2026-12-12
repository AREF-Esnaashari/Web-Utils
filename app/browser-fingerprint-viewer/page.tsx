import { BrowserFingerprintViewerPage } from "@/components/tools/browser-fingerprint-viewer";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("browser-fingerprint-viewer");

export default function Page() {
    return <BrowserFingerprintViewerPage />;
}
