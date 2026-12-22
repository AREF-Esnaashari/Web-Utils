"use client";

import { FormTool, type FormToolField } from "@/components/tool-kit/form-tool";
import { argon2Tool } from "@/lib/password-hashing";

const FIELDS: FormToolField[] = [
    {
        "id": "mode",
        "label": "Mode",
        "type": "select",
        "defaultValue": "hash",
        "options": [
            {
                "value": "hash",
                "label": "Hash a password"
            },
            {
                "value": "verify",
                "label": "Verify against a hash"
            }
        ]
    },
    {
        "id": "password",
        "label": "Password",
        "defaultValue": ""
    },
    {
        "id": "variant",
        "label": "Variant",
        "type": "select",
        "defaultValue": "argon2id",
        "options": [
            {
                "value": "argon2id",
                "label": "Argon2id (recommended)"
            },
            {
                "value": "argon2i",
                "label": "Argon2i"
            },
            {
                "value": "argon2d",
                "label": "Argon2d"
            }
        ]
    },
    {
        "id": "memory",
        "label": "Memory (KiB)",
        "defaultValue": "19456",
        "type": "number"
    },
    {
        "id": "iterations",
        "label": "Iterations",
        "defaultValue": "2",
        "type": "number"
    },
    {
        "id": "parallelism",
        "label": "Parallelism",
        "defaultValue": "1",
        "type": "number"
    },
    {
        "id": "length",
        "label": "Hash length (bytes)",
        "defaultValue": "32",
        "type": "number"
    },
    {
        "id": "salt",
        "label": "Salt (blank = random)",
        "defaultValue": ""
    },
    {
        "id": "hash",
        "label": "Hash to verify (verify mode)",
        "defaultValue": ""
    }
];

export function Argon2HashPage() {
    return <FormTool name="ARGON2 Hash" description="Hash passwords with Argon2id, Argon2i or Argon2d, or verify an Argon2 hash." fields={FIELDS} calculate={(fields) => argon2Tool(fields)} />;
}
