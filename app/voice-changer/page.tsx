import { VoiceChangerPage } from "@/components/tools/voice-changer";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("voice-changer");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<VoiceChangerPage />}>
            <ToolHelp path="/voice-changer" />
        </ToolPageShell>
    );
}
