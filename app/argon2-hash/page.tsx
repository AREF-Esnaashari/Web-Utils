import { Argon2HashPage } from "@/components/tools/argon2-hash";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("argon2-hash");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<Argon2HashPage />}>
            <ToolHelp path="/argon2-hash" />
        </ToolPageShell>
    );
}
