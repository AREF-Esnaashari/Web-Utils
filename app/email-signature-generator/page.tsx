import { EmailSignatureGeneratorPage } from "@/components/tools/email-signature-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("email-signature-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<EmailSignatureGeneratorPage />}>
            <ToolHelp path="/email-signature-generator" />
        </ToolPageShell>
    );
}
