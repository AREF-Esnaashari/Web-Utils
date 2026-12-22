import { BrowserMockupPage } from "@/components/tools/browser-mockup";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("browser-mockup");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<BrowserMockupPage />}>
            <ToolHelp path="/browser-mockup" />
        </ToolPageShell>
    );
}
