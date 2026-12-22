import { CountdownTimerPage } from "@/components/tools/countdown-timer";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("countdown-timer");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CountdownTimerPage />}>
            <ToolHelp path="/countdown-timer" />
        </ToolPageShell>
    );
}
