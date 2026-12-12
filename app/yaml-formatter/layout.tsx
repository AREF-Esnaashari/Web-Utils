import { FormatToolLayout, formatMetadata } from "@/components/view/format-tool";

export const metadata = formatMetadata("yaml");

export default function Layout({ children }: { children: React.ReactNode }) {
    return <FormatToolLayout format="yaml">{children}</FormatToolLayout>;
}
