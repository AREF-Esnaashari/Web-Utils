import { CssTriangleGeneratorPage } from "@/components/tools/css-triangle-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("css-triangle-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CssTriangleGeneratorPage />}>
            <ToolHelp path="/css-triangle-generator" />
        </ToolPageShell>
    );
}
