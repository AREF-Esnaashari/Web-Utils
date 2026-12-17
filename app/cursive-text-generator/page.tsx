import { CursiveTextGeneratorPage } from "@/components/tools/cursive-text-generator";
import { ToolPageShell } from "@/components/shared/tool-page-shell";
import { ToolHelp } from "@/components/shared/tool-seo-section";

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CursiveTextGeneratorPage />}>
            <ToolHelp path="/cursive-text-generator" />
        </ToolPageShell>
    );
}
