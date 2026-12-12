import { GifToPngPage } from "@/components/tools/gif-to-png";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("gif-to-png");

export default function Page() {
    return <GifToPngPage />;
}
