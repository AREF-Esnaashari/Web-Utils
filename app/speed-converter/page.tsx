import { SpeedConverterPage } from "@/components/tools/speed-converter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("speed-converter");

export default function Page() {
    return <SpeedConverterPage />;
}
