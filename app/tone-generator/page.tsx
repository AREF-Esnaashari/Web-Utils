import { ToneGeneratorPage } from "@/components/tools/tone-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("tone-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ToneGeneratorPage />}>
            <ToolHelp path="/tone-generator" />
        </ToolPageShell>
    );
}
