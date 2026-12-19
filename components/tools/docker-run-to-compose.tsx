"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { dockerRunToCompose } from "@/lib/tools/developer";

export function DockerRunToComposePage() {
    return (
        <TextTool
            name="Docker Run To Compose"
            description="Docker Run To Compose runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => dockerRunToCompose(text, fields)}
        />
    );
}
