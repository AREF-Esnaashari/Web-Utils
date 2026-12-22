import { ReverseAudioPage } from "@/components/tools/reverse-audio";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("reverse-audio");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ReverseAudioPage />}>
            <ToolHelp path="/reverse-audio" />
        </ToolPageShell>
    );
}
