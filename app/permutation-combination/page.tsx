import { PermutationCombinationPage } from "@/components/tools/permutation-combination";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("permutation-combination");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PermutationCombinationPage />}>
            <ToolHelp path="/permutation-combination" />
        </ToolPageShell>
    );
}
