import { VoiceChangerPage } from "@/components/tools/voice-changer";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("voice-changer");

export default function Page() {
    return <VoiceChangerPage />;
}
