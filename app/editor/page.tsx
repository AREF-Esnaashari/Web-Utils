import { EditorTool } from "@/components/workspace/editor-tool";
import { ToolPageShell } from "@/components/shared/tool-page-shell";
import { ToolHelp } from "@/components/shared/tool-seo-section";

export default function EditorPage() {
    return <ToolPageShell toolSlot={<EditorTool />}>
            <ToolHelp path="/editor" />
        </ToolPageShell>;
}
