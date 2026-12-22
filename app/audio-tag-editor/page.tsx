import { AudioTagEditorPage } from "@/components/tools/audio-tag-editor";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("audio-tag-editor");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<AudioTagEditorPage />}>
            <ToolHelp path="/audio-tag-editor" />
        </ToolPageShell>
    );
}
