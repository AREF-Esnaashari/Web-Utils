import { RegexSplitterPage } from "@/components/tools/regex-splitter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("regex-splitter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<RegexSplitterPage />}>
            <ToolHelp path="/regex-splitter" />
        </ToolPageShell>
    );
}
