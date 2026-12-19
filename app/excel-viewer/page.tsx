import { OfflineToolPage } from "@/components/tool-kit/offline-tool-page";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export default function Page() {
    return (
        <OfflineToolPage slug="excel-viewer">
            <ToolHelp path="/excel-viewer" />
        </OfflineToolPage>
    );
}
