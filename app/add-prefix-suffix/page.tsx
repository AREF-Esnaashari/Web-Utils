import { AddPrefixSuffixPage } from "@/components/tools/add-prefix-suffix";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("add-prefix-suffix");

export default function Page() {
    return <AddPrefixSuffixPage />;
}
