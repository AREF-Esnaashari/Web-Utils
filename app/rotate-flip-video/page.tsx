import { RotateFlipVideoPage } from "@/components/tools/rotate-flip-video";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("rotate-flip-video");

export default function Page() {
    return <RotateFlipVideoPage />;
}
