import { WebcamRecorderPage } from "@/components/tools/webcam-recorder";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("webcam-recorder");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<WebcamRecorderPage />}>
            <ToolHelp path="/webcam-recorder" />
        </ToolPageShell>
    );
}
