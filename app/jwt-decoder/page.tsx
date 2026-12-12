import { JwtDecoderPage } from "@/components/tools/jwt-decoder";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("jwt-decoder");

export default function Page() {
    return <JwtDecoderPage />;
}
