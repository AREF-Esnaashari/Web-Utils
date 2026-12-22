import { HtmlMinifierPage } from "@/components/tools/html-minifier";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("html-minifier");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<HtmlMinifierPage />}>
            <ToolHelp path="/html-minifier" />
        </ToolPageShell>
    );
}
