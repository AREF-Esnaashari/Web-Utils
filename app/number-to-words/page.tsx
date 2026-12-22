import { NumberToWordsPage } from "@/components/tools/number-to-words";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("number-to-words");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<NumberToWordsPage />}>
            <ToolHelp path="/number-to-words" />
        </ToolPageShell>
    );
}
