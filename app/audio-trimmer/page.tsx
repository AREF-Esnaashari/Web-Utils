import { AudioTrimmerPage } from "@/components/tools/audio-trimmer";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("audio-trimmer");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<AudioTrimmerPage />}>
            <ToolHelp path="/audio-trimmer" />
        </ToolPageShell>
    );
}
