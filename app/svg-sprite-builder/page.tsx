import { SvgSpriteBuilderPage } from "@/components/tools/svg-sprite-builder";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("svg-sprite-builder");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SvgSpriteBuilderPage />}>
            <ToolHelp path="/svg-sprite-builder" />
        </ToolPageShell>
    );
}
