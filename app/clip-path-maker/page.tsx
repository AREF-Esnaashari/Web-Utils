import { ClipPathMakerPage } from "@/components/tools/clip-path-maker";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("clip-path-maker");

export default function Page() {
    return <ClipPathMakerPage />;
}
