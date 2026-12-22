import { AudiogramVideoMakerPage } from "@/components/tools/audiogram-video-maker";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("audiogram-video-maker");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<AudiogramVideoMakerPage />}>
            <ToolHelp path="/audiogram-video-maker" />
        </ToolPageShell>
    );
}
