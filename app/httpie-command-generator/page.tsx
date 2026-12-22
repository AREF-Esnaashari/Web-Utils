import { HttpieCommandGeneratorPage } from "@/components/tools/httpie-command-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("httpie-command-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<HttpieCommandGeneratorPage />}>
            <ToolHelp path="/httpie-command-generator" />
        </ToolPageShell>
    );
}
