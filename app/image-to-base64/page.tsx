import { ImageToBase64Page } from "@/components/tools/image-to-base64";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("image-to-base64");

export default function Page() {
    return <ImageToBase64Page />;
}
