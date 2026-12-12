import { BinauralBeatsPage } from "@/components/tools/binaural-beats";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("binaural-beats");

export default function Page() {
    return <BinauralBeatsPage />;
}
