'use client';

import { FileTool, type FileToolField } from '@/components/tool-kit/file-tool';

const FIELDS: FileToolField[] = [
  {
    id: 'componentName',
    label: 'React Component Name',
    defaultValue: 'SvgIcon',
    placeholder: 'MyIcon',
  },
];

async function runTool(files: File[], fields: Record<string, string>) {
  const { svgToReactComponent } = await import('@/lib/svg-tools');

  const inputs = await Promise.all(
    files.map(async (file) => ({
      name: file.name,
      type: file.type,
      bytes: new Uint8Array(await file.arrayBuffer()),
    }))
  );

  return svgToReactComponent(inputs, fields);
}

export function SvgToReactComponentPage() {
  return (
    <FileTool
      name="SVG To React Component"
      description="Convert SVG files into reusable React TypeScript components."
      accept="image/svg+xml,.svg"
      multiple={false}
      fields={FIELDS}
      runTool={runTool}
    />
  );
}
