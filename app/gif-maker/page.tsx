import { GifMakerPage } from "@/components/tools/gif-maker";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("gif-maker");

export default function Page() {
    return <GifMakerPage />;
}
