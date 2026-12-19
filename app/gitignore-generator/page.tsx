import { GitignoreGeneratorPage } from "@/components/tools/gitignore-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export default function Page() {
    return (
        <ToolPageShell toolSlot={<GitignoreGeneratorPage />}>
            <ToolHelp path="/gitignore-generator" />
        </ToolPageShell>
    );
}
