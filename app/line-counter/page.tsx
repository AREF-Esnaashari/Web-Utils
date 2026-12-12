import { LineCounterPage } from "@/components/tools/line-counter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("line-counter");

export default function Page() {
    return <LineCounterPage />;
}
