import { JwtExpiryInspectorPage } from "@/components/tools/jwt-expiry-inspector";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("jwt-expiry-inspector");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<JwtExpiryInspectorPage />}>
            <ToolHelp path="/jwt-expiry-inspector" />
        </ToolPageShell>
    );
}
