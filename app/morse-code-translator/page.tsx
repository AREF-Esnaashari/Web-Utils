import { MorseCodeTranslatorPage } from "@/components/tools/morse-code-translator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("morse-code-translator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<MorseCodeTranslatorPage />}>
            <ToolHelp path="/morse-code-translator" />
        </ToolPageShell>
    );
}
