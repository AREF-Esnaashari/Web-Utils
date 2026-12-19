import { OfflineToolPage } from "@/components/tool-kit/offline-tool-page";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export default function Page() {
    return (
        <OfflineToolPage slug="base64">
            <ToolHelp path="/base64" />
        </OfflineToolPage>
    );
}
