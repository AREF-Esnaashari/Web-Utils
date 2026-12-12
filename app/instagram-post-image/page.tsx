import { InstagramPostImagePage } from "@/components/tools/instagram-post-image";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("instagram-post-image");

export default function Page() {
    return <InstagramPostImagePage />;
}
