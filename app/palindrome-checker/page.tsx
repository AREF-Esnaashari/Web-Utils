import { PalindromeCheckerPage } from "@/components/tools/palindrome-checker";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("palindrome-checker");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PalindromeCheckerPage />}>
            <ToolHelp path="/palindrome-checker" />
        </ToolPageShell>
    );
}
