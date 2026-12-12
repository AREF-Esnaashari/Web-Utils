import { ImageToSvgTracerPage } from "@/components/tools/image-to-svg-tracer";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("image-to-svg-tracer");

export default function Page() {
    return <ImageToSvgTracerPage />;
}
