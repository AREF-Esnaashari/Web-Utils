import { UnicodeCharacterInspectorPage } from "@/components/tools/unicode-character-inspector";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("unicode-character-inspector");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<UnicodeCharacterInspectorPage />}>
            <ToolHelp path="/unicode-character-inspector" />
        </ToolPageShell>
    );
}
