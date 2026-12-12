import { MockJsonGeneratorPage } from "@/components/tools/mock-json-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("mock-json-generator");

export default function Page() {
    return <MockJsonGeneratorPage />;
}
