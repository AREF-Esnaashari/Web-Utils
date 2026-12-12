import { WindowsWindowFramePage } from "@/components/tools/windows-window-frame";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("windows-window-frame");

export default function Page() {
    return <WindowsWindowFramePage />;
}
