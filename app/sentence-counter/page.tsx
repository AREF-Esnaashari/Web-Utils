import { SentenceCounterPage } from "@/components/tools/sentence-counter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("sentence-counter");

export default function Page() {
    return <SentenceCounterPage />;
}
