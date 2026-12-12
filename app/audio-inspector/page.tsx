import { AudioInspectorPage } from "@/components/tools/audio-inspector";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("audio-inspector");

export default function Page() {
    return <AudioInspectorPage />;
}
