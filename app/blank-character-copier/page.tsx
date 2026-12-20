import { BlankCharacterCopierPage } from "@/components/tools/blank-character-copier";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("blank-character-copier");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<BlankCharacterCopierPage />}>
            <ToolHelp path="/blank-character-copier" />
        </ToolPageShell>
    );
}
