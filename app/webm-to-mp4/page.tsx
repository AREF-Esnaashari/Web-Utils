import { WebmToMp4Page } from "@/components/tools/webm-to-mp4";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("webm-to-mp4");

export default function Page() {
    return <WebmToMp4Page />;
}
