import { SshKeyFingerprintPage } from "@/components/tools/ssh-key-fingerprint";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("ssh-key-fingerprint");

export default function Page() {
    return <SshKeyFingerprintPage />;
}
