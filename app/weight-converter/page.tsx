import { WeightConverterPage } from "@/components/tools/weight-converter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("weight-converter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<WeightConverterPage />}>
            <ToolHelp path="/weight-converter" />
        </ToolPageShell>
    );
}
