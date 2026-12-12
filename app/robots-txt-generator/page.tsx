import { RobotsTxtGeneratorPage } from "@/components/tools/robots-txt-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("robots-txt-generator");

export default function Page() {
    return <RobotsTxtGeneratorPage />;
}
