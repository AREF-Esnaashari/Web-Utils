import { EncryptedZipCreatorPage } from "@/components/tools/encrypted-zip-creator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("encrypted-zip-creator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<EncryptedZipCreatorPage />}>
            <ToolHelp path="/encrypted-zip-creator" />
        </ToolPageShell>
    );
}
