import { GitCommandReferencePage } from "@/components/tools/git-command-reference";
import { catalogMetadata } from "@/lib/catalog";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export const metadata = catalogMetadata("git-command-reference");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<GitCommandReferencePage />}>
            <ToolHelp path="/git-command-reference" />
        </ToolPageShell>
    );
}
