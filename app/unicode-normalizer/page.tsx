import { UnicodeNormalizerPage } from "@/components/tools/unicode-normalizer";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("unicode-normalizer");

export default function Page() {
    return <UnicodeNormalizerPage />;
}
