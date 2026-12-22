import { CurlGeneratorPage } from "@/components/tools/curl-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("curl-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CurlGeneratorPage />}>
            <ToolHelp path="/curl-generator" />
        </ToolPageShell>
    );
}
