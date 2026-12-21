import { PassphraseGeneratorPage } from "@/components/tools/passphrase-generator";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export default function Page() {
    return <PassphraseGeneratorPage help={<ToolHelp path="/passphrase-generator" />} />;
}
