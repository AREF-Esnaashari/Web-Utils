import { HtmlTableToCsvPage } from "@/components/tools/html-table-to-csv";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("html-table-to-csv");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<HtmlTableToCsvPage />}>
            <ToolHelp path="/html-table-to-csv" />
        </ToolPageShell>
    );
}
