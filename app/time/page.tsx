import { TimePage } from "@/app/time/_components/time-page";
import type { Metadata } from "next";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { metadataAlternates } from "@/lib/i18n/locale-url";

export const metadata: Metadata = {
  title: "Unix Epoch Time Converter",
  description: "Convert Unix timestamps to human-readable dates and vice-versa. A fast, free online time manipulation tool for developers.",
  keywords: ["epoch converter", "unix time", "timestamp converter", "date format", "developer time tool"],
  alternates: metadataAlternates("/time"),
};

export default function Page() {
    return <ToolPageShell toolSlot={<TimePage />}>
            <ToolHelp path="/time" />
        </ToolPageShell>;
}
