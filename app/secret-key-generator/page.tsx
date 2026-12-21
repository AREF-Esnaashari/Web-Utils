import { SecretKeyGeneratorPage } from "@/components/tools/secret-key-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SecretKeyGeneratorPage />}>
            <ToolHelp path="/secret-key-generator" />
        </ToolPageShell>
    );
}
