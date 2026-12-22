import { LutColorGradingPage } from "@/components/tools/lut-color-grading";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("lut-color-grading");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<LutColorGradingPage />}>
            <ToolHelp path="/lut-color-grading" />
        </ToolPageShell>
    );
}
