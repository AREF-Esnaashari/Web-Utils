import { OfflineToolPage } from "@/components/tool-kit/offline-tool-page";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export default function Page() {
    return (
        <OfflineToolPage slug="hash-generator">
            <ToolHelp path="/hash-generator" />
        </OfflineToolPage>
    );
}
