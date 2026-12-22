import { ResistorColorCodePage } from "@/components/tools/resistor-color-code";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("resistor-color-code");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ResistorColorCodePage />}>
            <ToolHelp path="/resistor-color-code" />
        </ToolPageShell>
    );
}
