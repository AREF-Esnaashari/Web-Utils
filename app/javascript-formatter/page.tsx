import { JavascriptFormatterPage } from "@/components/tools/javascript-formatter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("javascript-formatter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<JavascriptFormatterPage />}>
            <ToolHelp path="/javascript-formatter" />
        </ToolPageShell>
    );
}
