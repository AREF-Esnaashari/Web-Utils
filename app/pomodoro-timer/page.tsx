import { PomodoroTimerPage } from "@/components/tools/pomodoro-timer";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pomodoro-timer");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PomodoroTimerPage />}>
            <ToolHelp path="/pomodoro-timer" />
        </ToolPageShell>
    );
}
