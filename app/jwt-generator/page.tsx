import { JwtGeneratorPage } from "@/components/tools/jwt-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("jwt-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<JwtGeneratorPage />}>
            <ToolHelp path="/jwt-generator" />
        </ToolPageShell>
    );
}
