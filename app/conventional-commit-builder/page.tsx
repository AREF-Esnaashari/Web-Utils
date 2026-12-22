import { ConventionalCommitBuilderPage } from "@/components/tools/conventional-commit-builder";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("conventional-commit-builder");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ConventionalCommitBuilderPage />}>
            <ToolHelp path="/conventional-commit-builder" />
        </ToolPageShell>
    );
}
