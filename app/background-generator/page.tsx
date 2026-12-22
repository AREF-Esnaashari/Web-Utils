import { BackgroundGeneratorPage } from "@/components/tools/background-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("background-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<BackgroundGeneratorPage />}>
            <ToolHelp path="/background-generator" />
        </ToolPageShell>
    );
}
