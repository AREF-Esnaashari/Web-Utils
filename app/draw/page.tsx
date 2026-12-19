import { DrawPage } from "@/app/draw/_components/draw-page";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export default function Page() {
    return (
        <ToolPageShell
            toolSlot={
                <>
                    <h1 className="sr-only">Online Diagram and Whiteboard Editor</h1>
                    <DrawPage />
                </>
            }
        >
            <ToolHelp path="/draw" />
        </ToolPageShell>
    );
}
