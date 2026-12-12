import { JoinSplitLinesPage } from "@/components/tools/join-split-lines";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("join-split-lines");

export default function Page() {
    return <JoinSplitLinesPage />;
}
