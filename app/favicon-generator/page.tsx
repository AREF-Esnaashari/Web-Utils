import { FaviconGeneratorPage } from "@/components/tools/favicon-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("favicon-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<FaviconGeneratorPage />}>
            <ToolHelp path="/favicon-generator" />
        </ToolPageShell>
    );
}
