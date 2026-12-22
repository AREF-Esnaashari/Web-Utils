import { UuidGeneratorPage } from "@/components/tools/uuid-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("uuid-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<UuidGeneratorPage />}>
            <ToolHelp path="/uuid-generator" />
        </ToolPageShell>
    );
}
