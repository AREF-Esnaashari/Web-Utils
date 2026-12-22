import { PrimeCheckerPage } from "@/components/tools/prime-checker";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("prime-checker");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PrimeCheckerPage />}>
            <ToolHelp path="/prime-checker" />
        </ToolPageShell>
    );
}
