import { SvgToWebpPage } from "@/components/tools/svg-to-webp";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("svg-to-webp");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SvgToWebpPage />}>
            <ToolHelp path="/svg-to-webp" />
        </ToolPageShell>
    );
}
