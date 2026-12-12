import { LinkedinBannerImagePage } from "@/components/tools/linkedin-banner-image";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("linkedin-banner-image");

export default function Page() {
    return <LinkedinBannerImagePage />;
}
