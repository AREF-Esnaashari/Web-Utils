import { OggToMp3Page } from "@/components/tools/ogg-to-mp3";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("ogg-to-mp3");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<OggToMp3Page />}>
            <ToolHelp path="/ogg-to-mp3" />
        </ToolPageShell>
    );
}
