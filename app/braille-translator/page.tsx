import { BrailleTranslatorPage } from "@/components/tools/braille-translator";
import { catalogMetadata } from "@/lib/catalog";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export const metadata = catalogMetadata("braille-translator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<BrailleTranslatorPage />}>
            <ToolHelp path="/braille-translator" />
        </ToolPageShell>
    );
}
