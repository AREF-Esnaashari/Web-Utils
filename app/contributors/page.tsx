import type { Metadata } from "next";
import { ContributorsPage } from "@/components/contributors/contributors-page";
import { metadataAlternates } from "@/lib/locale-url";

export const metadata: Metadata = {
    title: "Contributors",
    description: "The people who build Web Utils: commits, merged pull requests, repository stats and weekly activity from GitHub.",
    openGraph: {
        title: "Web Utils Contributors",
        description: "The people who build Web Utils: commits, merged pull requests, repository stats and weekly activity from GitHub.",
        url: "https://webutils.site/contributors",
    },
    alternates: metadataAlternates("/contributors"),
};

export default function Page() {
    return <ContributorsPage />;
}
