import { StitchImagesHorizontalPage } from "@/components/tools/stitch-images-horizontal";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("stitch-images-horizontal");

export default function Page() {
    return <StitchImagesHorizontalPage />;
}
