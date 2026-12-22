import { NatoPhoneticAlphabetPage } from "@/components/tools/nato-phonetic-alphabet";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("nato-phonetic-alphabet");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<NatoPhoneticAlphabetPage />}>
            <ToolHelp path="/nato-phonetic-alphabet" />
        </ToolPageShell>
    );
}
