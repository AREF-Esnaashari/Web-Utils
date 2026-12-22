import { Base32CodecPage } from "@/components/tools/base32-codec";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("base32-codec");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<Base32CodecPage />}>
            <ToolHelp path="/base32-codec" />
        </ToolPageShell>
    );
}
