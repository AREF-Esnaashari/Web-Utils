import { JwtExpiryInspectorPage } from "@/components/tools/jwt-expiry-inspector";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("jwt-expiry-inspector");

export default function Page() {
    return <JwtExpiryInspectorPage />;
}
