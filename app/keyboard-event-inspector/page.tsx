import { KeyboardEventInspectorPage } from "@/components/tools/keyboard-event-inspector";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("keyboard-event-inspector");

export default function Page() {
    return <KeyboardEventInspectorPage />;
}
