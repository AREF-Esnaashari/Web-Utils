import { PomodoroTimerPage } from "@/components/tools/pomodoro-timer";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pomodoro-timer");

export default function Page() {
    return <PomodoroTimerPage />;
}
