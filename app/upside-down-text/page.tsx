import { UpsideDownTextPage } from "@/components/tools/upside-down-text";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("upside-down-text");

export default function Page() {
    return <UpsideDownTextPage />;
}
