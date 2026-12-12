import { YoutubeBannerImagePage } from "@/components/tools/youtube-banner-image";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("youtube-banner-image");

export default function Page() {
    return <YoutubeBannerImagePage />;
}
