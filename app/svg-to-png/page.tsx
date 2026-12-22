import { SvgToPngPage } from "@/components/tools/svg-to-png";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("svg-to-png");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SvgToPngPage />}>
            <ToolHelp path="/svg-to-png" />
        </ToolPageShell>
    );
}
