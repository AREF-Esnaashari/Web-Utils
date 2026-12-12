import { ImageToIcoPage } from "@/components/tools/image-to-ico";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("image-to-ico");

export default function Page() {
    return <ImageToIcoPage />;
}
