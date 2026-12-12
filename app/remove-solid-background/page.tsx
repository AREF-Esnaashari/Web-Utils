import { RemoveSolidBackgroundPage } from "@/components/tools/remove-solid-background";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("remove-solid-background");

export default function Page() {
    return <RemoveSolidBackgroundPage />;
}
