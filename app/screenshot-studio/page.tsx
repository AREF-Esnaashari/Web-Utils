import { ScreenshotStudioPage } from "@/components/tools/screenshot-studio";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("screenshot-studio");

export default function Page() {
    return <ScreenshotStudioPage />;
}
