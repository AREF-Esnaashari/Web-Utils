import { Rot13Page } from "@/components/tools/rot13";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("rot13");

export default function Page() {
    return <Rot13Page />;
}
