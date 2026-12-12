import { LinkedinPostImagePage } from "@/components/tools/linkedin-post-image";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("linkedin-post-image");

export default function Page() {
    return <LinkedinPostImagePage />;
}
