import { PosterSplitterPage } from "@/components/tools/poster-splitter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("poster-splitter");

export default function Page() {
    return <PosterSplitterPage />;
}
