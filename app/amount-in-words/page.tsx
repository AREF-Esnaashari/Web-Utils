import { AmountInWordsPage } from "@/components/tools/amount-in-words";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("amount-in-words");

export default function Page() {
    return <AmountInWordsPage />;
}
