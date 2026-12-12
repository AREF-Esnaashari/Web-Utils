import { DrumMachinePage } from "@/components/tools/drum-machine";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("drum-machine");

export default function Page() {
    return <DrumMachinePage />;
}
