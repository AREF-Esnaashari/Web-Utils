import { RandomTeamGeneratorPage } from "@/components/tools/random-team-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("random-team-generator");

export default function Page() {
    return <RandomTeamGeneratorPage />;
}
