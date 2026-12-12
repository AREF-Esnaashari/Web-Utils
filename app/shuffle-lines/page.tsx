import { ShuffleLinesPage } from "@/components/tools/shuffle-lines";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("shuffle-lines");

export default function Page() {
    return <ShuffleLinesPage />;
}
