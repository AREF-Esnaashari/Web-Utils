import { CryptoRecipeWorkbenchPage } from "@/components/tools/crypto-recipe-workbench";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("crypto-recipe-workbench");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CryptoRecipeWorkbenchPage />}>
            <ToolHelp path="/crypto-recipe-workbench" />
        </ToolPageShell>
    );
}
