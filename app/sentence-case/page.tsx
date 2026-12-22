import { SentenceCasePage } from "@/components/tools/sentence-case";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("sentence-case");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SentenceCasePage />}>
            <ToolHelp path="/sentence-case" />
        </ToolPageShell>
    );
}
