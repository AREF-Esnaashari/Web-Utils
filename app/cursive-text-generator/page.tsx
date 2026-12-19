import { CursiveTextGeneratorPage } from "@/components/tools/cursive-text-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CursiveTextGeneratorPage />}>
            <ToolHelp path="/cursive-text-generator" />
        </ToolPageShell>
    );
}
