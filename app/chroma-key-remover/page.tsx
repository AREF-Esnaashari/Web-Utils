import { ChromaKeyRemoverPage } from "@/components/tools/chroma-key-remover";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("chroma-key-remover");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ChromaKeyRemoverPage />}>
            <ToolHelp path="/chroma-key-remover" />
        </ToolPageShell>
    );
}
