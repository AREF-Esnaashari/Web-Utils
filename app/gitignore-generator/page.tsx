import { GitignoreGeneratorPage } from "@/components/tools/gitignore-generator";
import { ToolPageShell } from "@/components/shared/tool-page-shell";
import { ToolHelp } from "@/components/shared/tool-seo-section";

export default function Page() {
    return (
        <ToolPageShell toolSlot={<GitignoreGeneratorPage />}>
            <ToolHelp path="/gitignore-generator" />
        </ToolPageShell>
    );
}
