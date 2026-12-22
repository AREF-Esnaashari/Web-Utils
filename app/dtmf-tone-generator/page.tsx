import { DtmfToneGeneratorPage } from "@/components/tools/dtmf-tone-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("dtmf-tone-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<DtmfToneGeneratorPage />}>
            <ToolHelp path="/dtmf-tone-generator" />
        </ToolPageShell>
    );
}
