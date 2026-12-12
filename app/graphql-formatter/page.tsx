import { GraphqlFormatterPage } from "@/components/tools/graphql-formatter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("graphql-formatter");

export default function Page() {
    return <GraphqlFormatterPage />;
}
