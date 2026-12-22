import { LetterFrequencyPage } from "@/components/tools/letter-frequency";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("letter-frequency");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<LetterFrequencyPage />}>
            <ToolHelp path="/letter-frequency" />
        </ToolPageShell>
    );
}
