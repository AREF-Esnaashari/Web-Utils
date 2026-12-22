import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/timesheet-to-invoice",
    title: "Timesheet To Invoice",
    description: "Turn timesheet hours into an invoice. Paste CSV, set hourly rates, add tax and discount, then print or download. Free and private.",
    keywords: [
        "timesheet to invoice",
        "timesheet",
        "to",
        "invoice",
        "business tool",
        "finance calculator",
        "invoice helper",
        "free online tool",
        "client-side",
        "privacy first",
        "no signup",
        "web utils",
    ],
    applicationCategory: "UtilitiesApplication",
    featureList: [
        "Paste timesheet CSV or tab-separated rows",
        "Hours as decimals or h:mm",
        "Per-row or default hourly rate",
        "Total hours, tax, discount and amount due",
        "Print or save as PDF, HTML and CSV download",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
