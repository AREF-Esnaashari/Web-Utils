import { AppIconGeneratorPage } from "@/components/tools/app-icon-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("app-icon-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<AppIconGeneratorPage />}>
            <ToolHelp path="/app-icon-generator" />
        </ToolPageShell>
    );
}
