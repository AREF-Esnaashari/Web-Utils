import { TextToBinaryPage } from "@/components/tools/text-to-binary";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("text-to-binary");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<TextToBinaryPage />}>
            <ToolHelp path="/text-to-binary" />
        </ToolPageShell>
    );
}
