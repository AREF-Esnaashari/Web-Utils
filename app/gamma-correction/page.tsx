import { GammaCorrectionPage } from "@/components/tools/gamma-correction";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("gamma-correction");

export default function Page() {
    return <GammaCorrectionPage />;
}
