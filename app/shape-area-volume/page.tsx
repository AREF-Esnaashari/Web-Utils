import { ShapeAreaVolumePage } from "@/components/tools/shape-area-volume";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("shape-area-volume");

export default function Page() {
    return <ShapeAreaVolumePage />;
}
