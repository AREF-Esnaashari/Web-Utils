import { MicCameraTestPage } from "@/components/tools/mic-camera-test";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("mic-camera-test");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<MicCameraTestPage />}>
            <ToolHelp path="/mic-camera-test" />
        </ToolPageShell>
    );
}
