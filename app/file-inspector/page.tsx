import { FileInspectorPage } from "@/components/tools/file-inspector";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("file-inspector");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<FileInspectorPage />}>
            <ToolHelp path="/file-inspector" />
        </ToolPageShell>
    );
}
