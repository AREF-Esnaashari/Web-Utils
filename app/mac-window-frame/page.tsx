import { MacWindowFramePage } from "@/components/tools/mac-window-frame";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("mac-window-frame");

export default function Page() {
    return <MacWindowFramePage />;
}
