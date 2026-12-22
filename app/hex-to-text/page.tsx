import { HexToTextPage } from "@/components/tools/hex-to-text";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("hex-to-text");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<HexToTextPage />}>
            <ToolHelp path="/hex-to-text" />
        </ToolPageShell>
    );
}
