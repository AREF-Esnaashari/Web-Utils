import { AxiosCodeGeneratorPage } from "@/components/tools/axios-code-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("axios-code-generator");

export default function Page() {
    return <AxiosCodeGeneratorPage />;
}
