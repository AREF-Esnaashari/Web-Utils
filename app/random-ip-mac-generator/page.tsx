import { RandomIpMacGeneratorPage } from "@/components/tools/random-ip-mac-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("random-ip-mac-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<RandomIpMacGeneratorPage />}>
            <ToolHelp path="/random-ip-mac-generator" />
        </ToolPageShell>
    );
}
