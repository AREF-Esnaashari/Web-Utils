import { LetterFrequencyPage } from "@/components/tools/letter-frequency";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("letter-frequency");

export default function Page() {
    return <LetterFrequencyPage />;
}
