import { OhmsLawPage } from "@/components/tools/ohms-law";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("ohms-law");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<OhmsLawPage />}>
            <ToolHelp path="/ohms-law" />
        </ToolPageShell>
    );
}
