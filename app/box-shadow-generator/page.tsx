import { BoxShadowGeneratorPage } from "@/components/tools/box-shadow-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("box-shadow-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<BoxShadowGeneratorPage />}>
            <ToolHelp path="/box-shadow-generator" />
        </ToolPageShell>
    );
}
