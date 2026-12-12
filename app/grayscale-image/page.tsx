import { GrayscaleImagePage } from "@/components/tools/grayscale-image";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("grayscale-image");

export default function Page() {
    return <GrayscaleImagePage />;
}
