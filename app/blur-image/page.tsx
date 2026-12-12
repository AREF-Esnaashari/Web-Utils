import { BlurImagePage } from "@/components/tools/blur-image";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("blur-image");

export default function Page() {
    return <BlurImagePage />;
}
