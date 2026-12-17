import { OfflineToolPage } from "@/components/offline/offline-tool-page";
import { ToolHelp } from "@/components/shared/tool-seo-section";

export default function Page() {
    return (
        <OfflineToolPage slug="split-pdf">
            <ToolHelp path="/split-pdf" />
        </OfflineToolPage>
    );
}
