import { SvgOptimizerPage } from "@/components/tools/svg-optimizer";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("svg-optimizer");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SvgOptimizerPage />}>
            <ToolHelp path="/svg-optimizer" />
        </ToolPageShell>
    );
}
