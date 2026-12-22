import { CookingConverterPage } from "@/components/tools/cooking-converter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("cooking-converter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CookingConverterPage />}>
            <ToolHelp path="/cooking-converter" />
        </ToolPageShell>
    );
}
