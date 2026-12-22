import { FileSplitterJoinerPage } from "@/components/tools/file-splitter-joiner";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("file-splitter-joiner");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<FileSplitterJoinerPage />}>
            <ToolHelp path="/file-splitter-joiner" />
        </ToolPageShell>
    );
}
