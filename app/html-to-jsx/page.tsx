import { HtmlToJsxPage } from "@/components/tools/html-to-jsx";
import { catalogMetadata } from "@/lib/catalog";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export const metadata = catalogMetadata("html-to-jsx");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<HtmlToJsxPage />}>
            <ToolHelp path="/html-to-jsx" />
        </ToolPageShell>
    );
}
