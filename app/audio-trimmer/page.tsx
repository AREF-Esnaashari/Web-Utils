import { AudioTrimmerPage } from "@/components/tools/audio-trimmer";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("audio-trimmer");

export default function Page() {
    return <AudioTrimmerPage />;
}
