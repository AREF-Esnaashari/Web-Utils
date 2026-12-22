import { MockDataGeneratorPage } from "@/components/tools/mock-data-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("mock-data-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<MockDataGeneratorPage />}>
            <ToolHelp path="/mock-data-generator" />
        </ToolPageShell>
    );
}
