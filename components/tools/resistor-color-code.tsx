"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { resistorCode } from "@/lib/misc-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "bands",
        "label": "Bands",
        "defaultValue": "4",
        "kind": "select",
        "options": [
            {
                "value": "4",
                "label": "4 bands"
            },
            {
                "value": "5",
                "label": "5 bands"
            }
        ]
    },
    {
        "id": "band1",
        "label": "Band 1",
        "defaultValue": "brown",
        "kind": "select",
        "options": [
            {
                "value": "black",
                "label": "Black"
            },
            {
                "value": "brown",
                "label": "Brown"
            },
            {
                "value": "red",
                "label": "Red"
            },
            {
                "value": "orange",
                "label": "Orange"
            },
            {
                "value": "yellow",
                "label": "Yellow"
            },
            {
                "value": "green",
                "label": "Green"
            },
            {
                "value": "blue",
                "label": "Blue"
            },
            {
                "value": "violet",
                "label": "Violet"
            },
            {
                "value": "grey",
                "label": "Grey"
            },
            {
                "value": "white",
                "label": "White"
            }
        ]
    },
    {
        "id": "band2",
        "label": "Band 2",
        "defaultValue": "black",
        "kind": "select",
        "options": [
            {
                "value": "black",
                "label": "Black"
            },
            {
                "value": "brown",
                "label": "Brown"
            },
            {
                "value": "red",
                "label": "Red"
            },
            {
                "value": "orange",
                "label": "Orange"
            },
            {
                "value": "yellow",
                "label": "Yellow"
            },
            {
                "value": "green",
                "label": "Green"
            },
            {
                "value": "blue",
                "label": "Blue"
            },
            {
                "value": "violet",
                "label": "Violet"
            },
            {
                "value": "grey",
                "label": "Grey"
            },
            {
                "value": "white",
                "label": "White"
            }
        ]
    },
    {
        "id": "band3",
        "label": "Band 3 (5-band only)",
        "defaultValue": "black",
        "kind": "select",
        "options": [
            {
                "value": "black",
                "label": "Black"
            },
            {
                "value": "brown",
                "label": "Brown"
            },
            {
                "value": "red",
                "label": "Red"
            },
            {
                "value": "orange",
                "label": "Orange"
            },
            {
                "value": "yellow",
                "label": "Yellow"
            },
            {
                "value": "green",
                "label": "Green"
            },
            {
                "value": "blue",
                "label": "Blue"
            },
            {
                "value": "violet",
                "label": "Violet"
            },
            {
                "value": "grey",
                "label": "Grey"
            },
            {
                "value": "white",
                "label": "White"
            }
        ],
        "showWhen": {
            "field": "bands",
            "values": [
                "5"
            ]
        }
    },
    {
        "id": "multiplier",
        "label": "Multiplier",
        "defaultValue": "red",
        "kind": "select",
        "options": [
            {
                "value": "black",
                "label": "Black"
            },
            {
                "value": "brown",
                "label": "Brown"
            },
            {
                "value": "red",
                "label": "Red"
            },
            {
                "value": "orange",
                "label": "Orange"
            },
            {
                "value": "yellow",
                "label": "Yellow"
            },
            {
                "value": "green",
                "label": "Green"
            },
            {
                "value": "blue",
                "label": "Blue"
            },
            {
                "value": "violet",
                "label": "Violet"
            },
            {
                "value": "grey",
                "label": "Grey"
            },
            {
                "value": "white",
                "label": "White"
            },
            {
                "value": "gold",
                "label": "Gold"
            },
            {
                "value": "silver",
                "label": "Silver"
            }
        ]
    },
    {
        "id": "tolerance",
        "label": "Tolerance",
        "defaultValue": "gold",
        "kind": "select",
        "options": [
            {
                "value": "brown",
                "label": "Brown ±1%"
            },
            {
                "value": "red",
                "label": "Red ±2%"
            },
            {
                "value": "green",
                "label": "Green ±0.5%"
            },
            {
                "value": "blue",
                "label": "Blue ±0.25%"
            },
            {
                "value": "violet",
                "label": "Violet ±0.1%"
            },
            {
                "value": "grey",
                "label": "Grey ±0.05%"
            },
            {
                "value": "gold",
                "label": "Gold ±5%"
            },
            {
                "value": "silver",
                "label": "Silver ±10%"
            },
            {
                "value": "none",
                "label": "None ±20%"
            }
        ]
    }
];

export function ResistorColorCodePage() {
    return <CalculatorTool name="Resistor Color Code" description="Find a resistor's value and tolerance from its colour bands." fields={FIELDS} compute={resistorCode} />;
}
