import { Base58Base85CodecPage } from "@/components/tools/base58-base85-codec";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("base58-base85-codec");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<Base58Base85CodecPage />}>
            <ToolHelp path="/base58-base85-codec" />
        </ToolPageShell>
    );
}
