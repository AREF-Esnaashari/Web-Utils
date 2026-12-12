import { SolarizeImagePage } from "@/components/tools/solarize-image";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("solarize-image");

export default function Page() {
    return <SolarizeImagePage />;
}
