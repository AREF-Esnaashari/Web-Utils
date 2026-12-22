import { ExifEditorPage } from "@/components/tools/exif-editor";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("exif-editor");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ExifEditorPage />}>
            <ToolHelp path="/exif-editor" />
        </ToolPageShell>
    );
}
