import { DotenvIniConverterPage } from "@/components/tools/dotenv-ini-converter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("dotenv-ini-converter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<DotenvIniConverterPage />}>
            <ToolHelp path="/dotenv-ini-converter" />
        </ToolPageShell>
    );
}
