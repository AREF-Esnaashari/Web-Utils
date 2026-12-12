import { SocialImageSizeGuidePage } from "@/components/tools/social-image-size-guide";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("social-image-size-guide");

export default function Page() {
    return <SocialImageSizeGuidePage />;
}
