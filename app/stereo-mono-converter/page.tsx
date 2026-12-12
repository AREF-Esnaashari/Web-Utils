import { StereoMonoConverterPage } from "@/components/tools/stereo-mono-converter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("stereo-mono-converter");

export default function Page() {
    return <StereoMonoConverterPage />;
}
