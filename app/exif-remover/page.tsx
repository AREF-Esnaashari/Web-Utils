import { ExifRemoverPage } from "@/components/tools/exif-remover";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("exif-remover");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ExifRemoverPage />}>
            <ToolHelp path="/exif-remover" />
        </ToolPageShell>
    );
}
