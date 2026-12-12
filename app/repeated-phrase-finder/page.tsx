import { RepeatedPhraseFinderPage } from "@/components/tools/repeated-phrase-finder";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("repeated-phrase-finder");

export default function Page() {
    return <RepeatedPhraseFinderPage />;
}
