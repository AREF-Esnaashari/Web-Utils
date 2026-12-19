import { CodeVideoPage } from "@/app/code-video/_components/code-video-page";
import { ToolPageShell } from "@/components/shared/tool-page-shell";
import { ToolHelp } from "@/components/shared/tool-seo-section";

export default function Page() {
    return (
        <ToolPageShell
            toolSlot={
                <>
                    <h1 className="sr-only">Code Typing Video Generator</h1>
                    <CodeVideoPage />
                </>
            }
        >
            <ToolHelp path="/code-video" />
        </ToolPageShell>
    );
}
