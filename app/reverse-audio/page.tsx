import { ReverseAudioPage } from "@/components/tools/reverse-audio";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("reverse-audio");

export default function Page() {
    return <ReverseAudioPage />;
}
