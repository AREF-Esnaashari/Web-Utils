import { DummyFileGeneratorPage } from "@/components/tools/dummy-file-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("dummy-file-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<DummyFileGeneratorPage />}>
            <ToolHelp path="/dummy-file-generator" />
        </ToolPageShell>
    );
}
