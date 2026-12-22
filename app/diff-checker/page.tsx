import { DiffCheckerPage } from "@/components/tools/diff-checker";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("diff-checker");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<DiffCheckerPage />}>
            <ToolHelp path="/diff-checker" />
        </ToolPageShell>
    );
}
