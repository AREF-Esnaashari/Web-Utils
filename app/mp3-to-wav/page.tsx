import { Mp3ToWavPage } from "@/components/tools/mp3-to-wav";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("mp3-to-wav");

export default function Page() {
    return <Mp3ToWavPage />;
}
