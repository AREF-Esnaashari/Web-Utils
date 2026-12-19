import { CodeToImagePage } from "@/components/tools/code-to-image";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export default function Page() {
    return (
        <ToolPageShell
            toolSlot={
                <>
                    <h1 className="sr-only">Code To Image</h1>
                    <CodeToImagePage />
                </>
            }
        >
            <ToolHelp path="/code-to-image" />
        </ToolPageShell>
    );
}
