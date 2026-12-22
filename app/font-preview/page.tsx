import { FontPreviewPage } from "@/components/tools/font-preview";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("font-preview");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<FontPreviewPage />}>
            <ToolHelp path="/font-preview" />
        </ToolPageShell>
    );
}
