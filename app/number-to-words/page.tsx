import { NumberToWordsPage } from "@/components/tools/number-to-words";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("number-to-words");

export default function Page() {
    return <NumberToWordsPage />;
}
