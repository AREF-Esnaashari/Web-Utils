"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { cookingConvert } from "@/lib/everyday-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "amount",
        "label": "Amount",
        "defaultValue": "1"
    },
    {
        "id": "from",
        "label": "Unit",
        "defaultValue": "cup",
        "kind": "select",
        "options": [
            {
                "value": "tsp",
                "label": "Teaspoon"
            },
            {
                "value": "tbsp",
                "label": "Tablespoon"
            },
            {
                "value": "floz",
                "label": "Fluid ounce"
            },
            {
                "value": "cup",
                "label": "Cup (US)"
            },
            {
                "value": "metriccup",
                "label": "Cup (metric)"
            },
            {
                "value": "pint",
                "label": "Pint"
            },
            {
                "value": "quart",
                "label": "Quart"
            },
            {
                "value": "gallon",
                "label": "Gallon"
            },
            {
                "value": "ml",
                "label": "Millilitre"
            },
            {
                "value": "l",
                "label": "Litre"
            }
        ]
    },
    {
        "id": "ingredient",
        "label": "Ingredient (for grams)",
        "defaultValue": "water",
        "kind": "select",
        "options": [
            {
                "value": "water",
                "label": "Water"
            },
            {
                "value": "milk",
                "label": "Milk"
            },
            {
                "value": "flour",
                "label": "Flour"
            },
            {
                "value": "sugar",
                "label": "Sugar"
            },
            {
                "value": "brownsugar",
                "label": "Brown sugar"
            },
            {
                "value": "butter",
                "label": "Butter"
            },
            {
                "value": "oil",
                "label": "Oil"
            },
            {
                "value": "honey",
                "label": "Honey"
            },
            {
                "value": "rice",
                "label": "Rice"
            },
            {
                "value": "salt",
                "label": "Salt"
            }
        ]
    }
];

export function CookingConverterPage() {
    return <CalculatorTool name="Cooking Converter" description="Convert cups, tablespoons, teaspoons, millilitres and grams for recipes." fields={FIELDS} compute={cookingConvert} />;
}
