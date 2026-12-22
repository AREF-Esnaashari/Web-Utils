import { EncryptedShareLinkPage } from "@/components/tools/encrypted-share-link";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("encrypted-share-link");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<EncryptedShareLinkPage />}>
            <ToolHelp path="/encrypted-share-link" />
        </ToolPageShell>
    );
}
