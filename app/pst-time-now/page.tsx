import { PstTimeNowPage } from "@/components/tools/pst-time-now";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pst-time-now");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PstTimeNowPage />}>
            <ToolHelp path="/pst-time-now" />
        </ToolPageShell>
    );
}
