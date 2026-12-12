import { SshKeyGeneratorPage } from "@/components/tools/ssh-key-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("ssh-key-generator");

export default function Page() {
    return <SshKeyGeneratorPage />;
}
