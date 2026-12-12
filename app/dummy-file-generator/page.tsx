import { DummyFileGeneratorPage } from "@/components/tools/dummy-file-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("dummy-file-generator");

export default function Page() {
    return <DummyFileGeneratorPage />;
}
