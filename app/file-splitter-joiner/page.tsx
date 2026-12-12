import { FileSplitterJoinerPage } from "@/components/tools/file-splitter-joiner";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("file-splitter-joiner");

export default function Page() {
    return <FileSplitterJoinerPage />;
}
