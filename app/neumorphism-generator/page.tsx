import { NeumorphismGeneratorPage } from "@/components/tools/neumorphism-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("neumorphism-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<NeumorphismGeneratorPage />}>
            <ToolHelp path="/neumorphism-generator" />
        </ToolPageShell>
    );
}
