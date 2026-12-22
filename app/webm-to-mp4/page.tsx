import { WebmToMp4Page } from "@/components/tools/webm-to-mp4";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("webm-to-mp4");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<WebmToMp4Page />}>
            <ToolHelp path="/webm-to-mp4" />
        </ToolPageShell>
    );
}
