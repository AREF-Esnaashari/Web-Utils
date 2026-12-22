import { SpeakerTestPage } from "@/components/tools/speaker-test";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("speaker-test");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SpeakerTestPage />}>
            <ToolHelp path="/speaker-test" />
        </ToolPageShell>
    );
}
