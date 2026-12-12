import { Base64DecoderPage } from "@/components/tools/base64-decoder";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("base64-decoder");

export default function Page() {
    return <Base64DecoderPage />;
}
