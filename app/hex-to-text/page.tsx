import { HexToTextPage } from "@/components/tools/hex-to-text";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("hex-to-text");

export default function Page() {
    return <HexToTextPage />;
}
