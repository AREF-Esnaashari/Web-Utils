import { SignatureGeneratorPage } from "@/components/tools/signature-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("signature-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SignatureGeneratorPage />}>
            <ToolHelp path="/signature-generator" />
        </ToolPageShell>
    );
}
