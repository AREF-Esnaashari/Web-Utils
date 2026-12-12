import { GithubUrlParserPage } from "@/components/tools/github-url-parser";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("github-url-parser");

export default function Page() {
    return <GithubUrlParserPage />;
}
