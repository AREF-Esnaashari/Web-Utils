import { BpmDetectorPage } from "@/components/tools/bpm-detector";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("bpm-detector");

export default function Page() {
    return <BpmDetectorPage />;
}
