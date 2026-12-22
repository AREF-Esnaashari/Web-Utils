import { CssFormatterPage } from "@/components/tools/css-formatter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("css-formatter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CssFormatterPage />}>
            <ToolHelp path="/css-formatter" />
        </ToolPageShell>
    );
}
