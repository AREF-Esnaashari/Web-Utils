import { SqlInClauseGeneratorPage } from "@/components/tools/sql-in-clause-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("sql-in-clause-generator");

export default function Page() {
    return <SqlInClauseGeneratorPage />;
}
