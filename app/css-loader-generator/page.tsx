import { CssLoaderGeneratorPage } from "@/components/tools/css-loader-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("css-loader-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CssLoaderGeneratorPage />}>
            <ToolHelp path="/css-loader-generator" />
        </ToolPageShell>
    );
}
