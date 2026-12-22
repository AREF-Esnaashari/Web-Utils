import { GitBranchNameGeneratorPage } from "@/components/tools/git-branch-name-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("git-branch-name-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<GitBranchNameGeneratorPage />}>
            <ToolHelp path="/git-branch-name-generator" />
        </ToolPageShell>
    );
}
