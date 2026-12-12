import { InstagramStoryImagePage } from "@/components/tools/instagram-story-image";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("instagram-story-image");

export default function Page() {
    return <InstagramStoryImagePage />;
}
