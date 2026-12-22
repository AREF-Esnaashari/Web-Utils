"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [
    {
        "id": "black",
        "label": "Input black",
        "defaultValue": "0",
        "kind": "range",
        "min": 0,
        "max": 254
    },
    {
        "id": "white",
        "label": "Input white",
        "defaultValue": "255",
        "kind": "range",
        "min": 1,
        "max": 255
    },
    {
        "id": "gamma",
        "label": "Gamma",
        "defaultValue": "1",
        "kind": "range",
        "min": 0.1,
        "max": 3,
        "step": 0.05
    },
    {
        "id": "outBlack",
        "label": "Output black",
        "defaultValue": "0",
        "kind": "range",
        "min": 0,
        "max": 255
    },
    {
        "id": "outWhite",
        "label": "Output white",
        "defaultValue": "255",
        "kind": "range",
        "min": 0,
        "max": 255
    }
];

export function LevelsCurvesEditorPage() {
    return <ImageFilterTool name="Levels And Curves Editor" description="Set black point, white point, gamma and output range." controls={CONTROLS} filter="levels" />;
}
