import { SvgBlobGeneratorPage } from "@/components/tools/svg-blob-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("svg-blob-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SvgBlobGeneratorPage />}>
            <ToolHelp path="/svg-blob-generator" />
        </ToolPageShell>
    );
}
