import { BcryptGeneratorPage } from "@/components/tools/bcrypt-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("bcrypt-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<BcryptGeneratorPage />}>
            <ToolHelp path="/bcrypt-generator" />
        </ToolPageShell>
    );
}
