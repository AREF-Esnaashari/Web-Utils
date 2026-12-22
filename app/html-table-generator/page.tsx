import { HtmlTableGeneratorPage } from "@/components/tools/html-table-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("html-table-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<HtmlTableGeneratorPage />}>
            <ToolHelp path="/html-table-generator" />
        </ToolPageShell>
    );
}
