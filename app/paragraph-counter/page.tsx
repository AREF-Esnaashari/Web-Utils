import { ParagraphCounterPage } from "@/components/tools/paragraph-counter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("paragraph-counter");

export default function Page() {
    return <ParagraphCounterPage />;
}
