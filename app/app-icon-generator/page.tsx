import { AppIconGeneratorPage } from "@/components/tools/app-icon-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("app-icon-generator");

export default function Page() {
    return <AppIconGeneratorPage />;
}
