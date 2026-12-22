import { MuteVideoPage } from "@/components/tools/mute-video";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("mute-video");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<MuteVideoPage />}>
            <ToolHelp path="/mute-video" />
        </ToolPageShell>
    );
}
