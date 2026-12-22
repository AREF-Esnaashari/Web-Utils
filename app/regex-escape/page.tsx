import { RegexEscapePage } from "@/components/tools/regex-escape";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("regex-escape");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<RegexEscapePage />}>
            <ToolHelp path="/regex-escape" />
        </ToolPageShell>
    );
}
