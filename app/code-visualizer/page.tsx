import { CodeVisualizerContainer } from "@/app/code-visualizer/_components/code-visualizer-container";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export default function Page() {
    return (
        <ToolPageShell
            toolSlot={
                <>
                    <h1 className="sr-only">Code Visualizer — Step-by-Step Code Debugger</h1>
                    <CodeVisualizerContainer />
                </>
            }
        >
            <ToolHelp path="/code-visualizer" />
        </ToolPageShell>
    );
}
