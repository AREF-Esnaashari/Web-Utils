import { CircleCropPage } from "@/components/tools/circle-crop";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("circle-crop");

export default function Page() {
    return <CircleCropPage />;
}
