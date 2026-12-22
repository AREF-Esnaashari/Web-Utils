import { RingtoneMakerPage } from "@/components/tools/ringtone-maker";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("ringtone-maker");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<RingtoneMakerPage />}>
            <ToolHelp path="/ringtone-maker" />
        </ToolPageShell>
    );
}
