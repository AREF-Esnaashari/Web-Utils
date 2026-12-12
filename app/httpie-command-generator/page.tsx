import { HttpieCommandGeneratorPage } from "@/components/tools/httpie-command-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("httpie-command-generator");

export default function Page() {
    return <HttpieCommandGeneratorPage />;
}
