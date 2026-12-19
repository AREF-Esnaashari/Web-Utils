import { ImageEditorPage } from "@/app/image-editor/_components/image-editor-page";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export default function Page() {
    return (
        <ToolPageShell
            toolSlot={
                <>
                    <h1 className="sr-only">Image Editor</h1>
                    <ImageEditorPage />
                </>
            }
        >
            <ToolHelp path="/image-editor" />
        </ToolPageShell>
    );
}
