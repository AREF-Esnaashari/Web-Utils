import { ImagesToGifPage } from "@/components/tools/images-to-gif";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("images-to-gif");

export default function Page() {
    return <ImagesToGifPage />;
}
