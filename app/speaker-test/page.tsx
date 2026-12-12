import { SpeakerTestPage } from "@/components/tools/speaker-test";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("speaker-test");

export default function Page() {
    return <SpeakerTestPage />;
}
