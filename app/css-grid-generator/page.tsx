import { CssGridGeneratorPage } from "@/components/tools/css-grid-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("css-grid-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CssGridGeneratorPage />}>
            <ToolHelp path="/css-grid-generator" />
        </ToolPageShell>
    );
}
