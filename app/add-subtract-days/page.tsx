import { AddSubtractDaysPage } from "@/components/tools/add-subtract-days";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("add-subtract-days");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<AddSubtractDaysPage />}>
            <ToolHelp path="/add-subtract-days" />
        </ToolPageShell>
    );
}
