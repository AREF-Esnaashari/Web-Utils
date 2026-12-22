"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { shapeAreaVolume } from "@/lib/misc-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "shape",
        "label": "Shape",
        "defaultValue": "rectangle",
        "kind": "select",
        "options": [
            {
                "value": "square",
                "label": "Square (A = side)"
            },
            {
                "value": "rectangle",
                "label": "Rectangle (A = length, B = width)"
            },
            {
                "value": "circle",
                "label": "Circle (A = radius)"
            },
            {
                "value": "triangle",
                "label": "Triangle (A = base, B = height)"
            },
            {
                "value": "trapezoid",
                "label": "Trapezoid (A, B = bases, C = height)"
            },
            {
                "value": "ellipse",
                "label": "Ellipse (A, B = radii)"
            },
            {
                "value": "cube",
                "label": "Cube (A = side)"
            },
            {
                "value": "box",
                "label": "Box (A, B, C = length, width, height)"
            },
            {
                "value": "sphere",
                "label": "Sphere (A = radius)"
            },
            {
                "value": "cylinder",
                "label": "Cylinder (A = radius, B = height)"
            },
            {
                "value": "cone",
                "label": "Cone (A = radius, B = height)"
            },
            {
                "value": "pyramid",
                "label": "Square pyramid (A = base side, B = height)"
            }
        ]
    },
    {
        "id": "a",
        "label": "A",
        "defaultValue": "4"
    },
    {
        "id": "b",
        "label": "B",
        "defaultValue": "3"
    },
    {
        "id": "c",
        "label": "C",
        "defaultValue": ""
    }
];

export function ShapeAreaVolumePage() {
    return <CalculatorTool name="Shape Area Volume" description="Calculate area, perimeter, volume and surface area of common shapes." fields={FIELDS} compute={shapeAreaVolume} />;
}
