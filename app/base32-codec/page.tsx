import { Base32CodecPage } from "@/components/tools/base32-codec";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("base32-codec");

export default function Page() {
    return <Base32CodecPage />;
}
