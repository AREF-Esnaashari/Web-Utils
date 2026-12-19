"use client";

import { useI18n } from "@/components/layout/locale-provider";
import { ToolFrame } from "@/components/tool-kit/frame";

export function ComingSoonTool({ name, description }: { name: string; description: string }) {
    const { t } = useI18n();
    return (
        <ToolFrame name={name} description={description}>
            <p className="text-sm text-muted-foreground">{t("status.comingSoon")}</p>
        </ToolFrame>
    );
}
