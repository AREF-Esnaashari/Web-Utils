import { CompressVideoPage } from "@/components/tools/compress-video";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("compress-video");

export default function Page() {
    return <CompressVideoPage />;
}
