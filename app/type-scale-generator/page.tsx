import { TypeScaleGeneratorPage } from "@/components/tools/type-scale-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("type-scale-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<TypeScaleGeneratorPage />}>
            <ToolHelp path="/type-scale-generator" />
        </ToolPageShell>
    );
}
