import { MorseCodeTranslatorPage } from "@/components/tools/morse-code-translator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("morse-code-translator");

export default function Page() {
    return <MorseCodeTranslatorPage />;
}
