import { SshKeyFingerprintPage } from "@/components/tools/ssh-key-fingerprint";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("ssh-key-fingerprint");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SshKeyFingerprintPage />}>
            <ToolHelp path="/ssh-key-fingerprint" />
        </ToolPageShell>
    );
}
