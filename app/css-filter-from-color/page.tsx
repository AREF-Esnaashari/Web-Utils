import { CssFilterFromColorPage } from "@/components/tools/css-filter-from-color";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("css-filter-from-color");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CssFilterFromColorPage />}>
            <ToolHelp path="/css-filter-from-color" />
        </ToolPageShell>
    );
}
