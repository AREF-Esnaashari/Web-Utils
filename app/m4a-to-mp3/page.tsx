import { M4aToMp3Page } from "@/components/tools/m4a-to-mp3";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("m4a-to-mp3");

export default function Page() {
    return <M4aToMp3Page />;
}
