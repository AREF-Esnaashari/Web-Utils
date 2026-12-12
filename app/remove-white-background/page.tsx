import { RemoveWhiteBackgroundPage } from "@/components/tools/remove-white-background";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("remove-white-background");

export default function Page() {
    return <RemoveWhiteBackgroundPage />;
}
