import { VoiceRecorderPage } from "@/components/tools/voice-recorder";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("voice-recorder");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<VoiceRecorderPage />}>
            <ToolHelp path="/voice-recorder" />
        </ToolPageShell>
    );
}
