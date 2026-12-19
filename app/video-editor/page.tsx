import { VideoEditorPage } from "@/app/video-editor/_components/video-editor-page";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export default function Page() {
    return (
        <ToolPageShell
            toolSlot={
                <>
                    <h1 className="sr-only">Video Editor</h1>
                    <VideoEditorPage />
                </>
            }
        >
            <ToolHelp path="/video-editor" />
        </ToolPageShell>
    );
}
