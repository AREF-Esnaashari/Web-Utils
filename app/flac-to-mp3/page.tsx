import { FlacToMp3Page } from "@/components/tools/flac-to-mp3";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("flac-to-mp3");

export default function Page() {
    return <FlacToMp3Page />;
}
