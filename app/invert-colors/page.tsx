import { InvertColorsPage } from "@/components/tools/invert-colors";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("invert-colors");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<InvertColorsPage />}>
            <ToolHelp path="/invert-colors" />
        </ToolPageShell>
    );
}
