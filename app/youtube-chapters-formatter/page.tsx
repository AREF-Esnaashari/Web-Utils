import { YoutubeChaptersFormatterPage } from "@/components/tools/youtube-chapters-formatter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("youtube-chapters-formatter");

export default function Page() {
    return <YoutubeChaptersFormatterPage />;
}
