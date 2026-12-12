import { AudiogramVideoMakerPage } from "@/components/tools/audiogram-video-maker";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("audiogram-video-maker");

export default function Page() {
    return <AudiogramVideoMakerPage />;
}
