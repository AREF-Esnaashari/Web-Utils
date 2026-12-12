import { PolaroidFrameMakerPage } from "@/components/tools/polaroid-frame-maker";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("polaroid-frame-maker");

export default function Page() {
    return <PolaroidFrameMakerPage />;
}
