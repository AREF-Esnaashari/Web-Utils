import { Base64DecoderPage } from "@/components/tools/base64-decoder";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("base64-decoder");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<Base64DecoderPage />}>
            <ToolHelp path="/base64-decoder" />
        </ToolPageShell>
    );
}
