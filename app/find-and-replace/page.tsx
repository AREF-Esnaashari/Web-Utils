import { FindAndReplacePage } from "@/components/tools/find-and-replace";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("find-and-replace");

export default function Page() {
    return <FindAndReplacePage />;
}
