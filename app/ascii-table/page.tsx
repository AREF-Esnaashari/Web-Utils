import { AsciiTablePage } from "@/components/tools/ascii-table";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export default function Page() {
    return (
        <ToolPageShell toolSlot={<AsciiTablePage />}>
            <ToolHelp path="/ascii-table" />
        </ToolPageShell>
    );
}
