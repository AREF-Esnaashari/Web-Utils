import { AutoWhiteBalancePage } from "@/components/tools/auto-white-balance";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("auto-white-balance");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<AutoWhiteBalancePage />}>
            <ToolHelp path="/auto-white-balance" />
        </ToolPageShell>
    );
}
