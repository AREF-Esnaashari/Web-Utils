import { MakeImageSquarePage } from "@/components/tools/make-image-square";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("make-image-square");

export default function Page() {
    return <MakeImageSquarePage />;
}
