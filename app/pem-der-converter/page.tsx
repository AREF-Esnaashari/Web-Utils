import { PemDerConverterPage } from "@/components/tools/pem-der-converter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pem-der-converter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PemDerConverterPage />}>
            <ToolHelp path="/pem-der-converter" />
        </ToolPageShell>
    );
}
