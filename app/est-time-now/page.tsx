import { EstTimeNowPage } from "@/components/tools/est-time-now";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("est-time-now");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<EstTimeNowPage />}>
            <ToolHelp path="/est-time-now" />
        </ToolPageShell>
    );
}
