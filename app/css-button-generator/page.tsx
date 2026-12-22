import { CssButtonGeneratorPage } from "@/components/tools/css-button-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("css-button-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CssButtonGeneratorPage />}>
            <ToolHelp path="/css-button-generator" />
        </ToolPageShell>
    );
}
