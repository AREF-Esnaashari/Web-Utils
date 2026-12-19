import { FindAndReplacePage } from "@/components/tools/find-and-replace";
import { catalogMetadata } from "@/lib/catalog";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export const metadata = catalogMetadata("find-and-replace");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<FindAndReplacePage />}>
            <ToolHelp path="/find-and-replace" />
        </ToolPageShell>
    );
}
