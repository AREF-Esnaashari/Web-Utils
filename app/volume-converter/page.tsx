import { VolumeConverterPage } from "@/components/tools/volume-converter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("volume-converter");

export default function Page() {
    return <VolumeConverterPage />;
}
