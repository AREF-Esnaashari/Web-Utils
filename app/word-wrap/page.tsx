import { WordWrapPage } from "@/components/tools/word-wrap";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("word-wrap");

export default function Page() {
    return <WordWrapPage />;
}
