import { EmbossEffectPage } from "@/components/tools/emboss-effect";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("emboss-effect");

export default function Page() {
    return <EmbossEffectPage />;
}
