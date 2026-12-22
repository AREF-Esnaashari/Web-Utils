import { ImageConverterPage } from "@/components/tools/image-converter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("image-converter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ImageConverterPage />}>
            <ToolHelp path="/image-converter" />
        </ToolPageShell>
    );
}
