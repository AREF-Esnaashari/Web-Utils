import { FacebookCoverImagePage } from "@/components/tools/facebook-cover-image";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("facebook-cover-image");

export default function Page() {
    return <FacebookCoverImagePage />;
}
