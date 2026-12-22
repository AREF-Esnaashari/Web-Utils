import { TodaysDatePage } from "@/components/tools/todays-date";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("todays-date");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<TodaysDatePage />}>
            <ToolHelp path="/todays-date" />
        </ToolPageShell>
    );
}
