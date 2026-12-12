import { ResistorColorCodePage } from "@/components/tools/resistor-color-code";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("resistor-color-code");

export default function Page() {
    return <ResistorColorCodePage />;
}
