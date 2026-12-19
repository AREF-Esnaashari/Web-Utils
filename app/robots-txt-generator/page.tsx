import { RobotsTxtGeneratorPage } from "@/components/tools/robots-txt-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export default function Page() {
    return (
        <ToolPageShell toolSlot={<RobotsTxtGeneratorPage />}>
            <ToolHelp path="/robots-txt-generator" />
        </ToolPageShell>
    );
}
