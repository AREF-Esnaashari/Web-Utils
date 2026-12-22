import { TextToAsciiCodesPage } from "@/components/tools/text-to-ascii-codes";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("text-to-ascii-codes");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<TextToAsciiCodesPage />}>
            <ToolHelp path="/text-to-ascii-codes" />
        </ToolPageShell>
    );
}
