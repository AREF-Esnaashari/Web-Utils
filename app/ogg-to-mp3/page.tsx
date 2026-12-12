import { OggToMp3Page } from "@/components/tools/ogg-to-mp3";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("ogg-to-mp3");

export default function Page() {
    return <OggToMp3Page />;
}
