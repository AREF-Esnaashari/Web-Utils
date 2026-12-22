import { KeyPairGeneratorPage } from "@/components/tools/key-pair-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("key-pair-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<KeyPairGeneratorPage />}>
            <ToolHelp path="/key-pair-generator" />
        </ToolPageShell>
    );
}
