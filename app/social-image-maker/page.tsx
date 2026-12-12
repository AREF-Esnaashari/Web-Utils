import { SocialImageMakerPage } from "@/components/tools/social-image-maker";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("social-image-maker");

export default function Page() {
    return <SocialImageMakerPage />;
}
