import { AsciiTablePage } from "@/components/tools/ascii-table";
import { ToolPageShell } from "@/components/shared/tool-page-shell";
import { ToolHelp } from "@/components/shared/tool-seo-section";

export default function Page() {
    return (
        <ToolPageShell toolSlot={<AsciiTablePage />}>
            <ToolHelp path="/ascii-table" />
        </ToolPageShell>
    );
}
