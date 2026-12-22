import { BrowserInfoPage } from "@/components/tools/browser-info";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("browser-info");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<BrowserInfoPage />}>
            <ToolHelp path="/browser-info" />
        </ToolPageShell>
    );
}
