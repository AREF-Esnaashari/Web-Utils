import { BrailleTranslatorPage } from "@/components/tools/braille-translator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("braille-translator");

export default function Page() {
    return <BrailleTranslatorPage />;
}
