import { NormalizeAudioPage } from "@/components/tools/normalize-audio";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("normalize-audio");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<NormalizeAudioPage />}>
            <ToolHelp path="/normalize-audio" />
        </ToolPageShell>
    );
}
