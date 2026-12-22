import { JwtDecoderPage } from "@/components/tools/jwt-decoder";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("jwt-decoder");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<JwtDecoderPage />}>
            <ToolHelp path="/jwt-decoder" />
        </ToolPageShell>
    );
}
