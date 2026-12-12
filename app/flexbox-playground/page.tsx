import { FlexboxPlaygroundPage } from "@/components/tools/flexbox-playground";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("flexbox-playground");

export default function Page() {
    return <FlexboxPlaygroundPage />;
}
