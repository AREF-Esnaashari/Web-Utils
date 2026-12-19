import { StereoMonoConverterPage } from "@/components/tools/stereo-mono-converter";
import { catalogMetadata } from "@/lib/catalog";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export const metadata = catalogMetadata("stereo-mono-converter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<StereoMonoConverterPage />}>
            <ToolHelp path="/stereo-mono-converter" />
        </ToolPageShell>
    );
}
