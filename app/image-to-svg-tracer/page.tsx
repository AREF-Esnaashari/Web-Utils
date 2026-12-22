import { ImageToSvgTracerPage } from "@/components/tools/image-to-svg-tracer";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("image-to-svg-tracer");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ImageToSvgTracerPage />}>
            <ToolHelp path="/image-to-svg-tracer" />
        </ToolPageShell>
    );
}
