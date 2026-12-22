import { CssKeyframesGeneratorPage } from "@/components/tools/css-keyframes-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("css-keyframes-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CssKeyframesGeneratorPage />}>
            <ToolHelp path="/css-keyframes-generator" />
        </ToolPageShell>
    );
}
