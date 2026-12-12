import { TransliteratorPage } from "@/components/tools/transliterator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("transliterator");

export default function Page() {
    return <TransliteratorPage />;
}
