import { VoiceRecorderPage } from "@/components/tools/voice-recorder";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("voice-recorder");

export default function Page() {
    return <VoiceRecorderPage />;
}
