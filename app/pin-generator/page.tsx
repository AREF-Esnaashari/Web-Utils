import { PinGeneratorPage } from "@/components/tools/pin-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pin-generator");

export default function Page() {
    return <PinGeneratorPage />;
}
