import { JwtGeneratorPage } from "@/components/tools/jwt-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("jwt-generator");

export default function Page() {
    return <JwtGeneratorPage />;
}
