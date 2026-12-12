import { MovToMp4Page } from "@/components/tools/mov-to-mp4";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("mov-to-mp4");

export default function Page() {
    return <MovToMp4Page />;
}
