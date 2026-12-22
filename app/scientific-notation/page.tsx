import { ScientificNotationPage } from "@/components/tools/scientific-notation";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("scientific-notation");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ScientificNotationPage />}>
            <ToolHelp path="/scientific-notation" />
        </ToolPageShell>
    );
}
