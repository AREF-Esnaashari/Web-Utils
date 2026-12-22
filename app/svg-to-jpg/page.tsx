import { SvgToJpgPage } from "@/components/tools/svg-to-jpg";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("svg-to-jpg");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SvgToJpgPage />}>
            <ToolHelp path="/svg-to-jpg" />
        </ToolPageShell>
    );
}
