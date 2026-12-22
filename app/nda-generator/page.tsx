import { NdaGeneratorPage } from "@/components/tools/nda-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("nda-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<NdaGeneratorPage />}>
            <ToolHelp path="/nda-generator" />
        </ToolPageShell>
    );
}
