import { SocialImageResizerPage } from "@/components/tools/social-image-resizer";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("social-image-resizer");

export default function Page() {
    return <SocialImageResizerPage />;
}
