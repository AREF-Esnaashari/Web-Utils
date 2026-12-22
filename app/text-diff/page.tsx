import { TextDiffPage } from "@/components/tools/text-diff";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("text-diff");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<TextDiffPage />}>
            <ToolHelp path="/text-diff" />
        </ToolPageShell>
    );
}
