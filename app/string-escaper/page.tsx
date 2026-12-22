import { StringEscaperPage } from "@/components/tools/string-escaper";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("string-escaper");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<StringEscaperPage />}>
            <ToolHelp path="/string-escaper" />
        </ToolPageShell>
    );
}
