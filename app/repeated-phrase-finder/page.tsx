import { RepeatedPhraseFinderPage } from "@/components/tools/repeated-phrase-finder";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("repeated-phrase-finder");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<RepeatedPhraseFinderPage />}>
            <ToolHelp path="/repeated-phrase-finder" />
        </ToolPageShell>
    );
}
