import { DtmfToneGeneratorPage } from "@/components/tools/dtmf-tone-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("dtmf-tone-generator");

export default function Page() {
    return <DtmfToneGeneratorPage />;
}
