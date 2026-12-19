import { JoinSplitLinesPage } from "@/components/tools/join-split-lines";
import { catalogMetadata } from "@/lib/catalog";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export const metadata = catalogMetadata("join-split-lines");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<JoinSplitLinesPage />}>
            <ToolHelp path="/join-split-lines" />
        </ToolPageShell>
    );
}
