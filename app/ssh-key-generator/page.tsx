import { SshKeyGeneratorPage } from "@/components/tools/ssh-key-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("ssh-key-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SshKeyGeneratorPage />}>
            <ToolHelp path="/ssh-key-generator" />
        </ToolPageShell>
    );
}
