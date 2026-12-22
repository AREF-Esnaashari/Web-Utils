import { PixelArtEditorPage } from "@/components/tools/pixel-art-editor";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pixel-art-editor");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PixelArtEditorPage />}>
            <ToolHelp path="/pixel-art-editor" />
        </ToolPageShell>
    );
}
