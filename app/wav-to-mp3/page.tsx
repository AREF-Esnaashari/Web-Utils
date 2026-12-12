import { WavToMp3Page } from "@/components/tools/wav-to-mp3";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("wav-to-mp3");

export default function Page() {
    return <WavToMp3Page />;
}
