"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [];

async function runTool(files: File[]) {
    const { vcfConvert } = await import("@/lib/file-formats");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return vcfConvert(inputs);
}

export function VcfContactsConverterPage() {
    return <FileTool name="VCF Contacts Converter" description="Convert vCard contacts to CSV, or CSV to vCard." accept=".vcf,.csv,text/vcard,text/csv" multiple={false} fields={FIELDS} runTool={runTool} />;
}
