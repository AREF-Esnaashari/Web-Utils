import { TextToSpeechPage } from "@/components/tools/text-to-speech";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("text-to-speech");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<TextToSpeechPage />}>
            <ToolHelp path="/text-to-speech" />
        </ToolPageShell>
    );
}
