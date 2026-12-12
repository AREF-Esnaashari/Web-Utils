import { SubnetSplitterPage } from "@/components/tools/subnet-splitter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("subnet-splitter");

export default function Page() {
    return <SubnetSplitterPage />;
}
