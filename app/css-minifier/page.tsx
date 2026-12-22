import { CssMinifierPage } from "@/components/tools/css-minifier";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("css-minifier");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CssMinifierPage />}>
            <ToolHelp path="/css-minifier" />
        </ToolPageShell>
    );
}
