"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { convertTimeZone } from "@/lib/misc-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "time",
        "label": "Time",
        "defaultValue": "09:00"
    },
    {
        "id": "date",
        "label": "Date (empty = today)",
        "defaultValue": "",
        "hint": "YYYY-MM-DD"
    },
    {
        "id": "from",
        "label": "From",
        "defaultValue": "America/New_York",
        "kind": "select",
        "options": [
            {
                "value": "UTC",
                "label": "UTC"
            },
            {
                "value": "America/Los_Angeles",
                "label": "Pacific (Los Angeles)"
            },
            {
                "value": "America/Denver",
                "label": "Mountain (Denver)"
            },
            {
                "value": "America/Chicago",
                "label": "Central (Chicago)"
            },
            {
                "value": "America/New_York",
                "label": "Eastern (New York)"
            },
            {
                "value": "America/Sao_Paulo",
                "label": "São Paulo"
            },
            {
                "value": "Europe/London",
                "label": "London"
            },
            {
                "value": "Europe/Paris",
                "label": "Paris / Berlin"
            },
            {
                "value": "Europe/Moscow",
                "label": "Moscow"
            },
            {
                "value": "Asia/Dubai",
                "label": "Dubai"
            },
            {
                "value": "Asia/Kolkata",
                "label": "India (Kolkata)"
            },
            {
                "value": "Asia/Singapore",
                "label": "Singapore"
            },
            {
                "value": "Asia/Shanghai",
                "label": "China (Shanghai)"
            },
            {
                "value": "Asia/Tokyo",
                "label": "Tokyo"
            },
            {
                "value": "Australia/Sydney",
                "label": "Sydney"
            },
            {
                "value": "Pacific/Auckland",
                "label": "Auckland"
            }
        ]
    },
    {
        "id": "to",
        "label": "To",
        "defaultValue": "Europe/London",
        "kind": "select",
        "options": [
            {
                "value": "UTC",
                "label": "UTC"
            },
            {
                "value": "America/Los_Angeles",
                "label": "Pacific (Los Angeles)"
            },
            {
                "value": "America/Denver",
                "label": "Mountain (Denver)"
            },
            {
                "value": "America/Chicago",
                "label": "Central (Chicago)"
            },
            {
                "value": "America/New_York",
                "label": "Eastern (New York)"
            },
            {
                "value": "America/Sao_Paulo",
                "label": "São Paulo"
            },
            {
                "value": "Europe/London",
                "label": "London"
            },
            {
                "value": "Europe/Paris",
                "label": "Paris / Berlin"
            },
            {
                "value": "Europe/Moscow",
                "label": "Moscow"
            },
            {
                "value": "Asia/Dubai",
                "label": "Dubai"
            },
            {
                "value": "Asia/Kolkata",
                "label": "India (Kolkata)"
            },
            {
                "value": "Asia/Singapore",
                "label": "Singapore"
            },
            {
                "value": "Asia/Shanghai",
                "label": "China (Shanghai)"
            },
            {
                "value": "Asia/Tokyo",
                "label": "Tokyo"
            },
            {
                "value": "Australia/Sydney",
                "label": "Sydney"
            },
            {
                "value": "Pacific/Auckland",
                "label": "Auckland"
            }
        ]
    }
];

export function TimeZoneConverterPage() {
    return <CalculatorTool name="Time Zone Converter" description="Convert a time between any two time zones, with daylight saving handled." fields={FIELDS} compute={convertTimeZone} />;
}
