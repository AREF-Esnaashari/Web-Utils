import { PasswordGeneratorPage } from "@/components/tools/password-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PasswordGeneratorPage />}>
            <ToolHelp path="/password-generator" />
        </ToolPageShell>
    );
}
