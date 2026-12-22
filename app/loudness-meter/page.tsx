import { LoudnessMeterPage } from "@/components/tools/loudness-meter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("loudness-meter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<LoudnessMeterPage />}>
            <ToolHelp path="/loudness-meter" />
        </ToolPageShell>
    );
}
