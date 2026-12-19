import { SocialCharacterCounterPage } from "@/components/tools/social-character-counter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("social-character-counter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SocialCharacterCounterPage />}>
            <ToolHelp path="/social-character-counter" />
        </ToolPageShell>
    );
}
