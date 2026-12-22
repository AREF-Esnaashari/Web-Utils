import { CertificateDecoderPage } from "@/components/tools/certificate-decoder";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("certificate-decoder");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CertificateDecoderPage />}>
            <ToolHelp path="/certificate-decoder" />
        </ToolPageShell>
    );
}
