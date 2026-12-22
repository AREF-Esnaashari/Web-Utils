import { LineBreakFormatterPage } from "@/components/tools/line-break-formatter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("line-break-formatter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<LineBreakFormatterPage />}>
            <ToolHelp path="/line-break-formatter" />
        </ToolPageShell>
    );
}
