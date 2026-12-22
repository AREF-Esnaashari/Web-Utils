import { AxiosCodeGeneratorPage } from "@/components/tools/axios-code-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("axios-code-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<AxiosCodeGeneratorPage />}>
            <ToolHelp path="/axios-code-generator" />
        </ToolPageShell>
    );
}
