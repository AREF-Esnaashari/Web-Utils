import { XPostImagePage } from "@/components/tools/x-post-image";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("x-post-image");

export default function Page() {
    return <XPostImagePage />;
}
