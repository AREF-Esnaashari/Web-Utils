import { AudioJoinerPage } from "@/components/tools/audio-joiner";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("audio-joiner");

export default function Page() {
    return <AudioJoinerPage />;
}
