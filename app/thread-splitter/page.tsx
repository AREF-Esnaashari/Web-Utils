import { ThreadSplitterPage } from "@/components/tools/thread-splitter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("thread-splitter");

export default function Page() {
    return <ThreadSplitterPage />;
}
