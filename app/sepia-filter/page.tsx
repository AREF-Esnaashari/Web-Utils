import { SepiaFilterPage } from "@/components/tools/sepia-filter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("sepia-filter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SepiaFilterPage />}>
            <ToolHelp path="/sepia-filter" />
        </ToolPageShell>
    );
}
