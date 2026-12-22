import { SvgInspectorPage } from "@/components/tools/svg-inspector";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("svg-inspector");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SvgInspectorPage />}>
            <ToolHelp path="/svg-inspector" />
        </ToolPageShell>
    );
}
