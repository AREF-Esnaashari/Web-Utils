import { SignatureExtractorPage } from "@/components/tools/signature-extractor";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("signature-extractor");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SignatureExtractorPage />}>
            <ToolHelp path="/signature-extractor" />
        </ToolPageShell>
    );
}
