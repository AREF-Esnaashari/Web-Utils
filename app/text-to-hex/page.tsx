import { TextToHexPage } from "@/components/tools/text-to-hex";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("text-to-hex");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<TextToHexPage />}>
            <ToolHelp path="/text-to-hex" />
        </ToolPageShell>
    );
}
