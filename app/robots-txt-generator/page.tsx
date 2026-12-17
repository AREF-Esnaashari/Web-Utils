import { RobotsTxtGeneratorPage } from "@/components/tools/robots-txt-generator";
import { ToolPageShell } from "@/components/shared/tool-page-shell";
import { ToolHelp } from "@/components/shared/tool-seo-section";

export default function Page() {
    return (
        <ToolPageShell toolSlot={<RobotsTxtGeneratorPage />}>
            <ToolHelp path="/robots-txt-generator" />
        </ToolPageShell>
    );
}
