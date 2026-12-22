import { CreditNoteGeneratorPage } from "@/components/tools/credit-note-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("credit-note-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CreditNoteGeneratorPage />}>
            <ToolHelp path="/credit-note-generator" />
        </ToolPageShell>
    );
}
