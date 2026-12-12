import { ImageSteganographyPage } from "@/components/tools/image-steganography";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("image-steganography");

export default function Page() {
    return <ImageSteganographyPage />;
}
