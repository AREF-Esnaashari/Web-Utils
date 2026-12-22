import { NanoidGeneratorPage } from "@/components/tools/nanoid-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("nanoid-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<NanoidGeneratorPage />}>
            <ToolHelp path="/nanoid-generator" />
        </ToolPageShell>
    );
}
