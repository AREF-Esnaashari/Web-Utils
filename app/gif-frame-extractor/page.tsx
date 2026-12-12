import { GifFrameExtractorPage } from "@/components/tools/gif-frame-extractor";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("gif-frame-extractor");

export default function Page() {
    return <GifFrameExtractorPage />;
}
