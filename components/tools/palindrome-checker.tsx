"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { palindromeChecker } from "@/lib/tools/text";

export function PalindromeCheckerPage() {
    return (
        <TextTool
            name="Palindrome Checker"
            description="Palindrome Checker transforms pasted text on this device."
            transform={(text, fields) => palindromeChecker(text, fields)}
        />
    );
}
