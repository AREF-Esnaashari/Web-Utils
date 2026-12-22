import { WeeksInAYearPage } from "@/components/tools/weeks-in-a-year";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("weeks-in-a-year");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<WeeksInAYearPage />}>
            <ToolHelp path="/weeks-in-a-year" />
        </ToolPageShell>
    );
}
