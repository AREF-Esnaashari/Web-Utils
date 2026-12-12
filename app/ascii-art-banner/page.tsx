import { AsciiArtBannerPage } from "@/components/tools/ascii-art-banner";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("ascii-art-banner");

export default function Page() {
    return <AsciiArtBannerPage />;
}
