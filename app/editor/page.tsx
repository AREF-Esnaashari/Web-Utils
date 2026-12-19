import { EditorTool } from "@/components/workspace/editor-tool";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export default function EditorPage() {
    return <ToolPageShell toolSlot={<EditorTool />}>
            <ToolHelp path="/editor" />
        </ToolPageShell>;
}
