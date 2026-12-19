import { ImageEditorPage } from "@/app/image-editor/_components/image-editor-page";
import { ToolPageShell } from "@/components/shared/tool-page-shell";
import { ToolHelp } from "@/components/shared/tool-seo-section";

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
