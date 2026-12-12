import { LineNumbersPage } from "@/components/tools/line-numbers";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("line-numbers");

export default function Page() {
    return <LineNumbersPage />;
}
