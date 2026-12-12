import { GifToJpgPage } from "@/components/tools/gif-to-jpg";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("gif-to-jpg");

export default function Page() {
    return <GifToJpgPage />;
}
