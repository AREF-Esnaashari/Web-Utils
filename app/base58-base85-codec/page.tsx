import { Base58Base85CodecPage } from "@/components/tools/base58-base85-codec";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("base58-base85-codec");

export default function Page() {
    return <Base58Base85CodecPage />;
}
