import { DayOfWeekFinderPage } from "@/components/tools/day-of-week-finder";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("day-of-week-finder");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<DayOfWeekFinderPage />}>
            <ToolHelp path="/day-of-week-finder" />
        </ToolPageShell>
    );
}
