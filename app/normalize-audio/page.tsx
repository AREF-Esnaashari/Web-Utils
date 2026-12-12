import { NormalizeAudioPage } from "@/components/tools/normalize-audio";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("normalize-audio");

export default function Page() {
    return <NormalizeAudioPage />;
}
