import { CstTimeNowPage } from "@/components/tools/cst-time-now";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("cst-time-now");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CstTimeNowPage />}>
            <ToolHelp path="/cst-time-now" />
        </ToolPageShell>
    );
}
