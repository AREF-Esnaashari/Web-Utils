import { BoldTextGeneratorPage } from "@/components/tools/bold-text-generator";
import { ToolPageShell } from "@/components/shared/tool-page-shell";
import { ToolHelp } from "@/components/shared/tool-seo-section";

export default function Page() {
    return (
        <ToolPageShell toolSlot={<BoldTextGeneratorPage />}>
            <ToolHelp path="/bold-text-generator" />
        </ToolPageShell>
    );
}
