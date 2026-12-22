import { SalaryConverterPage } from "@/components/tools/salary-converter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("salary-converter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SalaryConverterPage />}>
            <ToolHelp path="/salary-converter" />
        </ToolPageShell>
    );
}
