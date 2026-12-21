import { UrlParserPage } from "@/components/tools/url-parser";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export default function Page() {
    return (
        <ToolPageShell toolSlot={<UrlParserPage />}>
            <ToolHelp path="/url-parser" />
        </ToolPageShell>
    );
}
