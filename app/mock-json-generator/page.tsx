import { MockJsonGeneratorPage } from "@/components/tools/mock-json-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("mock-json-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<MockJsonGeneratorPage />}>
            <ToolHelp path="/mock-json-generator" />
        </ToolPageShell>
    );
}
