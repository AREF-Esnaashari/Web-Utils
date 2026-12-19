"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { axiosCodeGenerator } from "@/lib/tools/developer";

export function AxiosCodeGeneratorPage() {
    return (
        <TextTool
            name="Axios Code Generator"
            description="Axios Code Generator runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => axiosCodeGenerator(text, fields)}
        />
    );
}
