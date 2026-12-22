import { CssClampGeneratorPage } from "@/components/tools/css-clamp-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("css-clamp-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CssClampGeneratorPage />}>
            <ToolHelp path="/css-clamp-generator" />
        </ToolPageShell>
    );
}
