import { SentenceCasePage } from "@/components/tools/sentence-case";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("sentence-case");

export default function Page() {
    return <SentenceCasePage />;
}
