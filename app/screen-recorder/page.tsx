import { ScreenRecorderPage } from "@/components/tools/screen-recorder";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("screen-recorder");

export default function Page() {
    return <ScreenRecorderPage />;
}
