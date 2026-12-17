import { CodeToImagePage } from "@/components/tools/code-to-image";
import { ToolPageShell } from "@/components/shared/tool-page-shell";

export default function Page() {
    return (
        <ToolPageShell
            toolSlot={
                <>
                    <h1 className="sr-only">Code To Image</h1>
                    <CodeToImagePage />
                </>
            }
        />
    );
}
