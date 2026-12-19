import { VideoEditorPage } from "@/app/video-editor/_components/video-editor-page";
import { ToolPageShell } from "@/components/shared/tool-page-shell";
import { ToolHelp } from "@/components/shared/tool-seo-section";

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
