import { VirtualPianoPage } from "@/components/tools/virtual-piano";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("virtual-piano");

export default function Page() {
    return <VirtualPianoPage />;
}
