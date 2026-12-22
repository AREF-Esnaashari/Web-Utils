import { TextShadowGeneratorPage } from "@/components/tools/text-shadow-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("text-shadow-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<TextShadowGeneratorPage />}>
            <ToolHelp path="/text-shadow-generator" />
        </ToolPageShell>
    );
}
