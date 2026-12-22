import { RsaKeyGeneratorPage } from "@/components/tools/rsa-key-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("rsa-key-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<RsaKeyGeneratorPage />}>
            <ToolHelp path="/rsa-key-generator" />
        </ToolPageShell>
    );
}
