import { ResizeVideoPage } from "@/components/tools/resize-video";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("resize-video");

export default function Page() {
    return <ResizeVideoPage />;
}
