import { FancyTextGeneratorPage } from "@/components/tools/fancy-text-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("fancy-text-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<FancyTextGeneratorPage />}>
            <ToolHelp path="/fancy-text-generator" />
        </ToolPageShell>
    );
}
