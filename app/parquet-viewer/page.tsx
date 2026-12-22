import { ParquetViewerPage } from "@/components/tools/parquet-viewer";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("parquet-viewer");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ParquetViewerPage />}>
            <ToolHelp path="/parquet-viewer" />
        </ToolPageShell>
    );
}
