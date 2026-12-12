import { FormatToolLayout, formatMetadata } from "@/components/view/format-tool";

export const metadata = formatMetadata("json");

export default function Layout({ children }: { children: React.ReactNode }) {
    return <FormatToolLayout format="json">{children}</FormatToolLayout>;
}
