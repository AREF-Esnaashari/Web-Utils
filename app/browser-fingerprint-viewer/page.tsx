import { BrowserFingerprintViewerPage } from "@/components/tools/browser-fingerprint-viewer";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("browser-fingerprint-viewer");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<BrowserFingerprintViewerPage />}>
            <ToolHelp path="/browser-fingerprint-viewer" />
        </ToolPageShell>
    );
}
