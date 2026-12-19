import { UuidPage } from "@/app/crypto/_components/uuid-page";
import type { Metadata } from "next";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { metadataAlternates } from "@/lib/i18n/locale-url";

export const metadata: Metadata = {
  title: "UUID Generator",
  description: "Generate secure UUIDs (v4) instantly. Free online developer tool for cryptographic identifiers.",
  keywords: ["uuid generator", "guid generator", "crypto tools", "random string", "developer tools"],
  alternates: metadataAlternates("/crypto"),
};

export default function Page() {
    return <ToolPageShell toolSlot={<UuidPage />}>
            <ToolHelp path="/crypto" />
        </ToolPageShell>;
}
