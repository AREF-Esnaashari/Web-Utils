import { FontPairingPage } from "@/components/tools/font-pairing";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("font-pairing");

export default function Page() {
    return <FontPairingPage />;
}
