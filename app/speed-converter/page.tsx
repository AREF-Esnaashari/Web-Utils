import { SpeedConverterPage } from "@/components/tools/speed-converter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("speed-converter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SpeedConverterPage />}>
            <ToolHelp path="/speed-converter" />
        </ToolPageShell>
    );
}
