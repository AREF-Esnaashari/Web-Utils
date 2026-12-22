import { FileTypeDetectorPage } from "@/components/tools/file-type-detector";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("file-type-detector");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<FileTypeDetectorPage />}>
            <ToolHelp path="/file-type-detector" />
        </ToolPageShell>
    );
}
