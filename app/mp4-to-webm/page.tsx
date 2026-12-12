import { Mp4ToWebmPage } from "@/components/tools/mp4-to-webm";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("mp4-to-webm");

export default function Page() {
    return <Mp4ToWebmPage />;
}
