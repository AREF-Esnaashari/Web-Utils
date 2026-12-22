import { BorderRadiusGeneratorPage } from "@/components/tools/border-radius-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("border-radius-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<BorderRadiusGeneratorPage />}>
            <ToolHelp path="/border-radius-generator" />
        </ToolPageShell>
    );
}
