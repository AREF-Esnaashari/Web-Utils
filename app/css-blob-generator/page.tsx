import { CssBlobGeneratorPage } from "@/components/tools/css-blob-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("css-blob-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CssBlobGeneratorPage />}>
            <ToolHelp path="/css-blob-generator" />
        </ToolPageShell>
    );
}
