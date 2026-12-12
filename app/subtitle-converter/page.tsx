import { SubtitleConverterPage } from "@/components/tools/subtitle-converter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("subtitle-converter");

export default function Page() {
    return <SubtitleConverterPage />;
}
