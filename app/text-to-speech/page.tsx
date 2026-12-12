import { TextToSpeechPage } from "@/components/tools/text-to-speech";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("text-to-speech");

export default function Page() {
    return <TextToSpeechPage />;
}
