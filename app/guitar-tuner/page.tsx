import { GuitarTunerPage } from "@/components/tools/guitar-tuner";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("guitar-tuner");

export default function Page() {
    return <GuitarTunerPage />;
}
