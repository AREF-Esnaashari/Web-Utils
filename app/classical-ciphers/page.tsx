import { ClassicalCiphersPage } from "@/components/tools/classical-ciphers";
import { catalogMetadata } from "@/lib/catalog";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export const metadata = catalogMetadata("classical-ciphers");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ClassicalCiphersPage />}>
            <ToolHelp path="/classical-ciphers" />
        </ToolPageShell>
    );
}
