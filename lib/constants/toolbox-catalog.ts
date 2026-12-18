export const CATALOG_CATEGORY_IDS = [
    "pdf",
    "images",
    "audio",
    "developer",
    "data",
    "text",
    "design",
    "calc",
    "security",
    "business",
    "social",
    "files",
] as const;

export type CatalogCategoryId = (typeof CATALOG_CATEGORY_IDS)[number];

export interface CatalogEntry {
    slug: string;
    name: string;
    description: string;
    category: CatalogCategoryId;
}

export const TOOLBOX_CATALOG: CatalogEntry[] = [
    {
        slug: "add-image-to-pdf",
        name: "Add Image To PDF",
        description: "Add Image To PDF runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "pdf-header-footer",
        name: "PDF Header Footer",
        description: "PDF Header Footer runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "add-pdf-page-numbers",
        name: "Add PDF Page Numbers",
        description: "Add PDF Page Numbers runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "add-pdf-margins",
        name: "Add PDF Margins",
        description: "Add PDF Margins runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "combine-pdf-and-images",
        name: "Combine PDF And Images",
        description: "Combine PDF And Images runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "compare-pdfs",
        name: "Compare Pdfs",
        description: "Compare Pdfs runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "compress-pdf",
        name: "Compress PDF",
        description: "Compress PDF runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "compress-pdf-to-size",
        name: "Compress PDF To Size",
        description: "Compress PDF To Size runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "crop-pdf",
        name: "Crop PDF",
        description: "Crop PDF runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "delete-pdf-pages",
        name: "Delete PDF Pages",
        description: "Delete PDF Pages runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "duplicate-pdf-pages",
        name: "Duplicate PDF Pages",
        description: "Duplicate PDF Pages runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "pdf-editor",
        name: "PDF Editor",
        description: "PDF Editor runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "excel-to-pdf",
        name: "Excel To PDF",
        description: "Excel To PDF runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "extract-pdf-images",
        name: "Extract PDF Images",
        description: "Extract PDF Images runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "extract-pdf-pages",
        name: "Extract PDF Pages",
        description: "Extract PDF Pages runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "fill-pdf-form",
        name: "Fill PDF Form",
        description: "Fill PDF Form runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "grayscale-pdf",
        name: "Grayscale PDF",
        description: "Grayscale PDF runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "images-to-pdf",
        name: "Images To PDF",
        description: "Images To PDF runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "insert-blank-pdf-pages",
        name: "Insert Blank PDF Pages",
        description: "Insert Blank PDF Pages runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "interleave-pdf-scans",
        name: "Interleave PDF Scans",
        description: "Interleave PDF Scans runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "invert-pdf-colors",
        name: "Invert PDF Colors",
        description: "Invert PDF Colors runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "pdf-scan-effect",
        name: "PDF Scan Effect",
        description: "PDF Scan Effect runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "merge-pdf",
        name: "Merge PDF",
        description: "Merge PDF runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "ocr-pdf",
        name: "OCR PDF",
        description: "OCR PDF runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "pdf-accessibility-checker",
        name: "PDF Accessibility Checker",
        description: "PDF Accessibility Checker runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "pdf-attachment-extractor",
        name: "PDF Attachment Extractor",
        description: "PDF Attachment Extractor runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "pdf-bates-numbering",
        name: "PDF Bates Numbering",
        description: "PDF Bates Numbering runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "pdf-booklet",
        name: "PDF Booklet",
        description: "PDF Booklet runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "pdf-bookmarks-editor",
        name: "PDF Bookmarks Editor",
        description: "PDF Bookmarks Editor runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "pdf-annotations-exporter",
        name: "PDF Annotations Exporter",
        description: "PDF Annotations Exporter runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "pdf-date-stamp",
        name: "PDF Date Stamp",
        description: "PDF Date Stamp runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "pdf-form-fields-inspector",
        name: "PDF Form Fields Inspector",
        description: "PDF Form Fields Inspector runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "pdf-letterhead-overlay",
        name: "PDF Letterhead Overlay",
        description: "PDF Letterhead Overlay runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "pdf-link-extractor",
        name: "PDF Link Extractor",
        description: "PDF Link Extractor runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "pdf-metadata-editor",
        name: "PDF Metadata Editor",
        description: "PDF Metadata Editor runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "pdf-n-up",
        name: "PDF N Up",
        description: "PDF N Up runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "pdf-page-counter",
        name: "PDF Page Counter",
        description: "Drop a PDF to see its page count and file size instantly. Runs in your browser — nothing is uploaded.",
        category: "pdf"
    },
    {
        slug: "pdf-page-dimensions",
        name: "PDF Page Dimensions",
        description: "PDF Page Dimensions runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "pdf-page-organizer",
        name: "PDF Page Organizer",
        description: "PDF Page Organizer runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "pdf-size-analyzer",
        name: "PDF Size Analyzer",
        description: "PDF Size Analyzer runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "pdf-structure-inspector",
        name: "PDF Structure Inspector",
        description: "PDF Structure Inspector runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "pdf-table-extractor",
        name: "PDF Table Extractor",
        description: "PDF Table Extractor runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "pdf-to-epub",
        name: "PDF To EPUB",
        description: "PDF To EPUB runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "pdf-to-html",
        name: "PDF To HTML",
        description: "PDF To HTML runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "pdf-to-images",
        name: "PDF To Images",
        description: "PDF To Images runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "pdf-to-long-image",
        name: "PDF To Long Image",
        description: "PDF To Long Image runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "pdf-to-markdown",
        name: "PDF To Markdown",
        description: "PDF To Markdown runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "pdf-to-pptx",
        name: "PDF To PPTX",
        description: "PDF To PPTX runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "pdf-to-text",
        name: "PDF To Text",
        description: "PDF To Text runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "pdf-to-webp",
        name: "PDF To WEBP",
        description: "PDF To WEBP runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "pdf-to-docx",
        name: "PDF To DOCX",
        description: "PDF To DOCX runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "pdf-word-counter",
        name: "PDF Word Counter",
        description: "PDF Word Counter runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "pptx-to-pdf",
        name: "PPTX To PDF",
        description: "PPTX To PDF runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "protect-pdf",
        name: "Protect PDF",
        description: "Protect PDF runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "rasterize-pdf",
        name: "Rasterize PDF",
        description: "Rasterize PDF runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "read-pdf-aloud",
        name: "Read PDF Aloud",
        description: "Read PDF Aloud runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "redact-pdf",
        name: "Redact PDF",
        description: "Redact PDF runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "remove-blank-pdf-pages",
        name: "Remove Blank PDF Pages",
        description: "Remove Blank PDF Pages runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "remove-pdf-metadata",
        name: "Remove PDF Metadata",
        description: "Remove PDF Metadata runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "reorder-pdf-pages",
        name: "Reorder PDF Pages",
        description: "Reorder PDF Pages runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "resize-pdf-pages",
        name: "Resize PDF Pages",
        description: "Resize PDF Pages runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "rotate-pdf",
        name: "Rotate PDF",
        description: "Rotate PDF runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "search-multiple-pdfs",
        name: "Search Multiple Pdfs",
        description: "Search Multiple Pdfs runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "sign-pdf",
        name: "Sign PDF",
        description: "Sign PDF runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "split-pdf",
        name: "Split PDF",
        description: "Split PDF runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "split-pdf-by-bookmarks",
        name: "Split PDF By Bookmarks",
        description: "Split PDF By Bookmarks runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "split-pdf-by-size",
        name: "Split PDF By Size",
        description: "Split PDF By Size runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "split-pdf-spreads",
        name: "Split PDF Spreads",
        description: "Split PDF Spreads runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "text-to-pdf",
        name: "Text To PDF",
        description: "Text To PDF runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "watermark-pdf",
        name: "Watermark PDF",
        description: "Watermark PDF runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "docx-to-pdf",
        name: "DOCX To PDF",
        description: "DOCX To PDF runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "change-pdf-password",
        name: "Change PDF Password",
        description: "Change PDF Password runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "csv-to-pdf",
        name: "CSV To PDF",
        description: "CSV To PDF runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "extract-odd-even-pages",
        name: "Extract ODD EVEN Pages",
        description: "Extract ODD EVEN Pages runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "heic-to-pdf",
        name: "HEIC To PDF",
        description: "HEIC To PDF runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "html-to-pdf",
        name: "HTML To PDF",
        description: "HTML To PDF runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "jpg-to-pdf",
        name: "JPG To PDF",
        description: "JPG To PDF runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "markdown-to-pdf",
        name: "Markdown To PDF",
        description: "Markdown To PDF runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "pdf-color-space-inspector",
        name: "PDF Color Space Inspector",
        description: "PDF Color Space Inspector runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "pdf-font-inspector",
        name: "PDF Font Inspector",
        description: "PDF Font Inspector runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "pdf-to-csv",
        name: "PDF To CSV",
        description: "PDF To CSV runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "pdf-to-jpg",
        name: "PDF To JPG",
        description: "PDF To JPG runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "pdf-to-png",
        name: "PDF To PNG",
        description: "PDF To PNG runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "pdf-version-checker",
        name: "PDF Version Checker",
        description: "PDF Version Checker runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "png-to-pdf",
        name: "PNG To PDF",
        description: "PNG To PDF runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "remove-pdf-page-ranges",
        name: "Remove PDF Page Ranges",
        description: "Remove PDF Page Ranges runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "resize-pdf-to-a4",
        name: "Resize PDF To A4",
        description: "Resize PDF To A4 runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "resize-pdf-to-letter",
        name: "Resize PDF To LETTER",
        description: "Resize PDF To LETTER runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "restrict-pdf-permissions",
        name: "Restrict PDF Permissions",
        description: "Restrict PDF Permissions runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "reverse-pdf-pages",
        name: "Reverse PDF Pages",
        description: "Reverse PDF Pages runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "unlock-pdf",
        name: "Unlock PDF",
        description: "Unlock PDF runs in your browser. Files stay on this device.",
        category: "pdf"
    },
    {
        slug: "add-background-to-image",
        name: "Add Background To Image",
        description: "Add Background To Image runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "add-text-to-gif",
        name: "Add Text To GIF",
        description: "Add Text To GIF runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "add-text-to-image",
        name: "Add Text To Image",
        description: "Add Text To Image runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "app-icon-generator",
        name: "App Icon Generator",
        description: "App Icon Generator runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "auto-white-balance",
        name: "Auto White Balance",
        description: "Auto White Balance runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "base64-to-image",
        name: "BASE64 To Image",
        description: "BASE64 To Image runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "batch-crop-to-ratio",
        name: "Batch Crop To Ratio",
        description: "Batch Crop To Ratio runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "batch-image-compressor",
        name: "Batch Image Compressor",
        description: "Batch Image Compressor runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "batch-image-rotate",
        name: "Batch Image Rotate",
        description: "Batch Image Rotate runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "batch-image-transform",
        name: "Batch Image Transform",
        description: "Batch Image Transform runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "browser-mockup",
        name: "Browser Mockup",
        description: "Browser Mockup runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "chroma-key-remover",
        name: "Chroma Key Remover",
        description: "Chroma Key Remover runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "circle-crop",
        name: "Circle Crop",
        description: "Circle Crop runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "compress-image-to-size",
        name: "Compress Image To Size",
        description: "Compress Image To Size runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "contact-sheet",
        name: "Contact Sheet",
        description: "Contact Sheet runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "image-cropper",
        name: "Image Cropper",
        description: "Image Cropper runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "dominant-color-extractor",
        name: "Dominant Color Extractor",
        description: "Dominant Color Extractor runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "exif-editor",
        name: "EXIF Editor",
        description: "EXIF Editor runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "favicon-generator",
        name: "Favicon Generator",
        description: "Favicon Generator runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "gif-maker",
        name: "GIF Maker",
        description: "GIF Maker runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "gif-speed-changer",
        name: "GIF Speed Changer",
        description: "GIF Speed Changer runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "halftone-effect",
        name: "Halftone Effect",
        description: "Halftone Effect runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "image-border-frame",
        name: "Image Border Frame",
        description: "Image Border Frame runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "image-color-blindness-preview",
        name: "Image Color Blindness Preview",
        description: "Image Color Blindness Preview runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "image-color-picker",
        name: "Image Color Picker",
        description: "Preview an image, click a pixel, and copy its hex colour. Runs in your browser — nothing is uploaded.",
        category: "images"
    },
    {
        slug: "image-combiner",
        name: "Image Combiner",
        description: "Image Combiner runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "image-compare",
        name: "Image Compare",
        description: "Image Compare runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "image-compressor",
        name: "Image Compressor",
        description: "Image Compressor runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "image-converter",
        name: "Image Converter",
        description: "Image Converter runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "image-denoise",
        name: "Image Denoise",
        description: "Image Denoise runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "image-dimensions",
        name: "Image Dimensions",
        description: "Image Dimensions runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "image-dithering",
        name: "Image Dithering",
        description: "Image Dithering runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "image-dpi-changer",
        name: "Image DPI Changer",
        description: "Image DPI Changer runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "image-effects",
        name: "Image Effects",
        description: "Image Effects runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "image-flipper",
        name: "Image Flipper",
        description: "Image Flipper runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "image-histogram",
        name: "Image Histogram",
        description: "Image Histogram runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "image-metadata-viewer",
        name: "Image Metadata Viewer",
        description: "Image Metadata Viewer runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "image-overlay",
        name: "Image Overlay",
        description: "Image Overlay runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "image-resizer",
        name: "Image Resizer",
        description: "Image Resizer runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "image-rotator",
        name: "Image Rotator",
        description: "Image Rotator runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "image-splitter",
        name: "Image Splitter",
        description: "Image Splitter runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "image-to-ascii",
        name: "Image To ASCII",
        description: "Image To ASCII runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "image-to-base64",
        name: "Image To BASE64",
        description: "Image To BASE64 runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "image-to-ico",
        name: "Image To ICO",
        description: "Image To ICO runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "image-to-svg-tracer",
        name: "Image To SVG Tracer",
        description: "Image To SVG Tracer runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "image-to-text",
        name: "Image To Text",
        description: "Image To Text runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "image-viewer",
        name: "Image Viewer",
        description: "Image Viewer runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "image-watermark",
        name: "Image Watermark",
        description: "Image Watermark runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "polaroid-frame-maker",
        name: "Polaroid Frame Maker",
        description: "Polaroid Frame Maker runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "levels-curves-editor",
        name: "Levels Curves Editor",
        description: "Levels Curves Editor runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "lut-color-grading",
        name: "Lut Color Grading",
        description: "Lut Color Grading runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "meme-generator",
        name: "Meme Generator",
        description: "Meme Generator runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "passport-photo-maker",
        name: "Passport Photo Maker",
        description: "Passport Photo Maker runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "photo-collage-maker",
        name: "Photo Collage Maker",
        description: "Photo Collage Maker runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "placeholder-image-generator",
        name: "Placeholder Image Generator",
        description: "Placeholder Image Generator runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "poster-splitter",
        name: "Poster Splitter",
        description: "Poster Splitter runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "remove-solid-background",
        name: "Remove Solid Background",
        description: "Remove Solid Background runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "replace-color",
        name: "Replace Color",
        description: "Replace Color runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "gif-resizer-optimizer",
        name: "GIF Resizer Optimizer",
        description: "GIF Resizer Optimizer runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "rounded-corners",
        name: "Rounded Corners",
        description: "Rounded Corners runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "screenshot-studio",
        name: "Screenshot Studio",
        description: "Screenshot Studio runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "signature-extractor",
        name: "Signature Extractor",
        description: "Signature Extractor runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "signature-generator",
        name: "Signature Generator",
        description: "Signature Generator runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "sprite-sheet-generator",
        name: "Sprite Sheet Generator",
        description: "Sprite Sheet Generator runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "tiff-to-png",
        name: "TIFF To PNG",
        description: "TIFF To PNG runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "add-caption-to-image",
        name: "Add Caption To Image",
        description: "Add Caption To Image runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "add-logo-to-image",
        name: "Add Logo To Image",
        description: "Add Logo To Image runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "avif-to-jpg",
        name: "AVIF To JPG",
        description: "AVIF To JPG runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "avif-to-png",
        name: "AVIF To PNG",
        description: "AVIF To PNG runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "batch-image-converter",
        name: "Batch Image Converter",
        description: "Batch Image Converter runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "batch-image-resizer",
        name: "Batch Image Resizer",
        description: "Batch Image Resizer runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "threshold-image",
        name: "Threshold Image",
        description: "Threshold Image runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "blur-image",
        name: "Blur Image",
        description: "Blur Image runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "bmp-to-png",
        name: "BMP To PNG",
        description: "BMP To PNG runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "colorize-image",
        name: "Colorize Image",
        description: "Colorize Image runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "duotone-effect",
        name: "Duotone Effect",
        description: "Duotone Effect runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "edge-detection",
        name: "Edge Detection",
        description: "Edge Detection runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "emboss-effect",
        name: "Emboss Effect",
        description: "Emboss Effect runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "film-grain",
        name: "Film Grain",
        description: "Film Grain runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "gamma-correction",
        name: "Gamma Correction",
        description: "Gamma Correction runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "gif-to-jpg",
        name: "GIF To JPG",
        description: "GIF To JPG runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "gif-to-png",
        name: "GIF To PNG",
        description: "GIF To PNG runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "grayscale-image",
        name: "Grayscale Image",
        description: "Grayscale Image runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "heic-to-jpg",
        name: "HEIC To JPG",
        description: "HEIC To JPG runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "heic-to-png",
        name: "HEIC To PNG",
        description: "HEIC To PNG runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "heic-to-webp",
        name: "HEIC To WEBP",
        description: "HEIC To WEBP runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "hue-shift",
        name: "Hue Shift",
        description: "Hue Shift runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "invert-colors",
        name: "Invert Colors",
        description: "Invert Colors runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "jpg-to-gif",
        name: "JPG To GIF",
        description: "JPG To GIF runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "jpg-to-png",
        name: "JPG To PNG",
        description: "JPG To PNG runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "jpg-to-webp",
        name: "JPG To WEBP",
        description: "JPG To WEBP runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "laptop-mockup",
        name: "Laptop Mockup",
        description: "Laptop Mockup runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "mac-window-frame",
        name: "MAC Window Frame",
        description: "MAC Window Frame runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "make-image-square",
        name: "Make Image Square",
        description: "Make Image Square runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "palette-from-image",
        name: "Palette From Image",
        description: "Palette From Image runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "phone-mockup",
        name: "Phone Mockup",
        description: "Phone Mockup runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "image-filters",
        name: "Image Filters",
        description: "Image Filters runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "photo-to-sketch",
        name: "Photo To Sketch",
        description: "Photo To Sketch runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "pixel-art-effect",
        name: "Pixel Art Effect",
        description: "Pixel Art Effect runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "png-to-gif",
        name: "PNG To GIF",
        description: "PNG To GIF runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "png-to-ico",
        name: "PNG To ICO",
        description: "PNG To ICO runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "png-to-jpg",
        name: "PNG To JPG",
        description: "PNG To JPG runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "png-to-webp",
        name: "PNG To WEBP",
        description: "PNG To WEBP runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "posterize-image",
        name: "Posterize Image",
        description: "Posterize Image runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "remove-white-background",
        name: "Remove White Background",
        description: "Remove White Background runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "sepia-filter",
        name: "Sepia Filter",
        description: "Sepia Filter runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "sharpen-image",
        name: "Sharpen Image",
        description: "Sharpen Image runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "solarize-image",
        name: "Solarize Image",
        description: "Solarize Image runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "split-image-in-half",
        name: "Split Image In Half",
        description: "Split Image In Half runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "stitch-images-horizontal",
        name: "Stitch Images Horizontal",
        description: "Stitch Images Horizontal runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "stitch-screenshots-vertical",
        name: "Stitch Screenshots Vertical",
        description: "Stitch Screenshots Vertical runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "strip-image-metadata",
        name: "Strip Image Metadata",
        description: "Strip Image Metadata runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "text-favicon",
        name: "Text Favicon",
        description: "Text Favicon runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "vignette-effect",
        name: "Vignette Effect",
        description: "Vignette Effect runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "web-image-optimizer",
        name: "Web Image Optimizer",
        description: "Web Image Optimizer runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "webp-to-jpg",
        name: "WEBP To JPG",
        description: "WEBP To JPG runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "webp-to-png",
        name: "WEBP To PNG",
        description: "WEBP To PNG runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "windows-window-frame",
        name: "Windows Window Frame",
        description: "Windows Window Frame runs in your browser. Files stay on this device.",
        category: "images"
    },
    {
        slug: "8d-audio-converter",
        name: "8d Audio Converter",
        description: "8d Audio Converter runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "add-text-to-video",
        name: "Add Text To Video",
        description: "Add Text To Video runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "audio-equalizer",
        name: "Audio Equalizer",
        description: "Audio Equalizer runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "audio-fade",
        name: "Audio Fade",
        description: "Audio Fade runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "audio-inspector",
        name: "Audio Inspector",
        description: "Audio Inspector runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "audio-joiner",
        name: "Audio Joiner",
        description: "Audio Joiner runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "audio-pitch-shifter",
        name: "Audio Pitch Shifter",
        description: "Audio Pitch Shifter runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "audio-spectrogram",
        name: "Audio Spectrogram",
        description: "Audio Spectrogram runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "audio-speed-changer",
        name: "Audio Speed Changer",
        description: "Audio Speed Changer runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "audio-tempo-changer",
        name: "Audio Tempo Changer",
        description: "Audio Tempo Changer runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "audio-to-mp3",
        name: "Audio To MP3",
        description: "Audio To MP3 runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "audio-to-opus",
        name: "Audio To OPUS",
        description: "Audio To OPUS runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "audio-to-wav",
        name: "Audio To WAV",
        description: "Audio To WAV runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "audio-trimmer",
        name: "Audio Trimmer",
        description: "Audio Trimmer runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "audio-volume",
        name: "Audio Volume",
        description: "Audio Volume runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "audio-waveform-image",
        name: "Audio Waveform Image",
        description: "Audio Waveform Image runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "audiogram-video-maker",
        name: "Audiogram Video Maker",
        description: "Audiogram Video Maker runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "bpm-detector",
        name: "Bpm Detector",
        description: "Bpm Detector runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "compress-video",
        name: "Compress Video",
        description: "Compress Video runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "crop-video",
        name: "Crop Video",
        description: "Crop Video runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "drum-machine",
        name: "Drum Machine",
        description: "Drum Machine runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "dtmf-tone-generator",
        name: "Dtmf Tone Generator",
        description: "Dtmf Tone Generator runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "extract-audio-from-video",
        name: "Extract Audio From Video",
        description: "Extract Audio From Video runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "gif-frame-extractor",
        name: "GIF Frame Extractor",
        description: "GIF Frame Extractor runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "guitar-tuner",
        name: "Guitar Tuner",
        description: "Guitar Tuner runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "hearing-test",
        name: "Hearing Test",
        description: "Hearing Test runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "images-to-video",
        name: "Images To Video",
        description: "Images To Video runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "loudness-meter",
        name: "Loudness Meter",
        description: "Loudness Meter runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "video-merger",
        name: "Video Merger",
        description: "Video Merger runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "mic-camera-test",
        name: "Mic Camera Test",
        description: "Mic Camera Test runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "sound-level-meter",
        name: "Sound Level Meter",
        description: "Sound Level Meter runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "audio-tag-editor",
        name: "Audio Tag Editor",
        description: "Audio Tag Editor runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "audio-mixer",
        name: "Audio Mixer",
        description: "Audio Mixer runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "mute-video",
        name: "Mute Video",
        description: "Mute Video runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "normalize-audio",
        name: "Normalize Audio",
        description: "Normalize Audio runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "metronome",
        name: "Metronome",
        description: "Metronome runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "remove-silence",
        name: "Remove Silence",
        description: "Remove Silence runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "resize-video",
        name: "Resize Video",
        description: "Resize Video runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "reverse-audio",
        name: "Reverse Audio",
        description: "Reverse Audio runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "ringtone-maker",
        name: "Ringtone Maker",
        description: "Ringtone Maker runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "rotate-flip-video",
        name: "Rotate Flip Video",
        description: "Rotate Flip Video runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "screen-recorder",
        name: "Screen Recorder",
        description: "Record your screen in the browser and download the clip as WebM. Runs in your browser — nothing is uploaded.",
        category: "audio"
    },
    {
        slug: "slowed-reverb-maker",
        name: "Slowed Reverb Maker",
        description: "Slowed Reverb Maker runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "speaker-test",
        name: "Speaker Test",
        description: "Speaker Test runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "stereo-mono-converter",
        name: "Stereo Mono Converter",
        description: "Stereo Mono Converter runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "subtitle-converter",
        name: "Subtitle Converter",
        description: "Subtitle Converter runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "subtitle-sync-shifter",
        name: "Subtitle Sync Shifter",
        description: "Subtitle Sync Shifter runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "tap-tempo",
        name: "Tap Tempo",
        description: "Tap Tempo runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "text-to-speech",
        name: "Text To Speech",
        description: "Text To Speech runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "tone-generator",
        name: "Tone Generator",
        description: "Tone Generator runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "trim-video",
        name: "Trim Video",
        description: "Trim Video runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "video-converter",
        name: "Video Converter",
        description: "Video Converter runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "video-frame-extractor",
        name: "Video Frame Extractor",
        description: "Video Frame Extractor runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "video-looper",
        name: "Video Looper",
        description: "Video Looper runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "video-metadata",
        name: "Video Metadata",
        description: "Video Metadata runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "video-speed-changer",
        name: "Video Speed Changer",
        description: "Video Speed Changer runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "video-thumbnail-grid",
        name: "Video Thumbnail Grid",
        description: "Video Thumbnail Grid runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "video-to-gif",
        name: "Video To GIF",
        description: "Video To GIF runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "video-volume-booster",
        name: "Video Volume Booster",
        description: "Video Volume Booster runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "virtual-piano",
        name: "Virtual Piano",
        description: "Virtual Piano runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "vocal-remover",
        name: "Vocal Remover",
        description: "Vocal Remover runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "voice-changer",
        name: "Voice Changer",
        description: "Voice Changer runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "voice-recorder",
        name: "Voice Recorder",
        description: "Voice Recorder runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "webcam-photo",
        name: "Webcam Photo",
        description: "Webcam Photo runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "webcam-recorder",
        name: "Webcam Recorder",
        description: "Webcam Recorder runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "noise-generator",
        name: "Noise Generator",
        description: "Noise Generator runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "binaural-beats",
        name: "Binaural Beats",
        description: "Binaural Beats runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "flac-to-mp3",
        name: "FLAC To MP3",
        description: "FLAC To MP3 runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "frequency-sweep",
        name: "Frequency Sweep",
        description: "Frequency Sweep runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "images-to-gif",
        name: "Images To GIF",
        description: "Images To GIF runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "m4a-to-mp3",
        name: "M4a To MP3",
        description: "M4a To MP3 runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "mov-to-mp4",
        name: "MOV To MP4",
        description: "MOV To MP4 runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "mp3-to-wav",
        name: "MP3 To WAV",
        description: "MP3 To WAV runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "mp4-to-webm",
        name: "MP4 To Webm",
        description: "MP4 To Webm runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "nightcore-maker",
        name: "Nightcore Maker",
        description: "Nightcore Maker runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "ogg-to-mp3",
        name: "OGG To MP3",
        description: "OGG To MP3 runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "video-to-mp3",
        name: "Video To MP3",
        description: "Extract audio from video or audio files and encode real 64–320 kbps MP3 tracks locally in your browser — files stay on this device.",
        category: "audio"
    },
    {
        slug: "volume-booster",
        name: "Volume Booster",
        description: "Volume Booster runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "wav-to-mp3",
        name: "WAV To MP3",
        description: "WAV To MP3 runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "webm-to-mp4",
        name: "Webm To MP4",
        description: "Webm To MP4 runs in your browser. Files stay on this device.",
        category: "audio"
    },
    {
        slug: "gitignore-generator",
        name: "Gitignore Generator",
        description: "Generate .gitignore files from language, framework, editor and OS templates plus custom rules in your browser — inputs stay on this device.",
        category: "developer"
    },
    {
        slug: "ascii-table",
        name: "ASCII Table",
        description: "Browse and search all 128 ASCII characters (0–127) with decimal, hex, octal, binary, escapes and HTML entities in your browser — stays on this device.",
        category: "developer"
    },
    {
        slug: "base32-codec",
        name: "Base32 Codec",
        description: "Base32 Codec runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "base58-base85-codec",
        name: "Base58 Base85 Codec",
        description: "Base58 Base85 Codec runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "base64",
        name: "BASE64",
        description: "BASE64 runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "browser-info",
        name: "Browser Info",
        description: "Browser Info runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "chmod-calculator",
        name: "Chmod Calculator",
        description: "Chmod Calculator runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "code-to-image",
        name: "Code To Image",
        description: "Turn source code into syntax-highlighted PNG, SVG, WebP, or JPEG images in your browser — files stay on this device.",
        category: "developer"
    },
    {
        slug: "common-ports-reference",
        name: "Common Ports Reference",
        description: "Common Ports Reference runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "conventional-commit-builder",
        name: "Conventional Commit Builder",
        description: "Conventional Commit Builder runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "cron-expression-helper",
        name: "CRON Expression Helper",
        description: "CRON Expression Helper runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "css-formatter",
        name: "CSS Formatter",
        description: "CSS Formatter runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "css-playground",
        name: "CSS Playground",
        description: "CSS Playground runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "css-specificity-calculator",
        name: "CSS Specificity Calculator",
        description: "CSS Specificity Calculator runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "curl-generator",
        name: "Curl Generator",
        description: "Curl Generator runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "curl-converter",
        name: "Curl Converter",
        description: "Curl Converter runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "diff-checker",
        name: "Diff Checker",
        description: "Diff Checker runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "docker-run-to-compose",
        name: "Docker Run To Compose",
        description: "Docker Run To Compose runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "fetch-code-generator",
        name: "Fetch Code Generator",
        description: "Generate fetch() code for a URL, method, headers and body. Runs in your browser.",
        category: "developer"
    },
    {
        slug: "git-branch-name-generator",
        name: "GIT Branch Name Generator",
        description: "GIT Branch Name Generator runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "git-command-reference",
        name: "GIT Command Reference",
        description: "Paste a Git command to explain it, search or browse by category, and copy syntax and examples. Runs in your browser.",
        category: "developer"
    },
    {
        slug: "github-url-parser",
        name: "Github URL Parser",
        description: "Github URL Parser runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "graphql-formatter",
        name: "Graphql Formatter",
        description: "Format, validate, or minify GraphQL queries, mutations, fragments, and schemas in your browser — stays on this device.",
        category: "developer"
    },
    {
        slug: "html-entity-encoder",
        name: "HTML Entity Encoder",
        description: "Encode HTML special characters, quotes, and Unicode symbols to named, decimal, or hex entities in your browser — text stays on this device.",
        category: "developer"
    },
    {
        slug: "html-formatter",
        name: "HTML Formatter",
        description: "HTML Formatter runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "html-validator",
        name: "HTML Validator",
        description: "Check HTML for a missing DOCTYPE, missing html, head or body tags, mismatched and unclosed tags. Runs in your browser — nothing is uploaded.",
        category: "developer"
    },
    {
        slug: "html-table-generator",
        name: "HTML Table Generator",
        description: "HTML Table Generator runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "html-to-jsx",
        name: "HTML To Jsx",
        description: "HTML To Jsx runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "http-headers-reference",
        name: "HTTP Headers Reference",
        description: "Browse HTTP headers and validate a pasted header block in your browser. Nothing is uploaded.",
        category: "developer"
    },
    {
        slug: "http-status-codes",
        name: "HTTP Status Codes",
        description: "HTTP Status Codes runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "ip-address-converter",
        name: "IP Address Converter",
        description: "IP Address Converter runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "ip-range-to-cidr",
        name: "IP Range To CIDR",
        description: "Convert an IPv4 start–end range into the smallest set of CIDR blocks that covers it. Runs in your browser — nothing is uploaded.",
        category: "developer"
    },
    {
        slug: "ipv6-calculator",
        name: "IPV6 Calculator",
        description: "IPV6 Calculator runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "javascript-formatter",
        name: "Javascript Formatter",
        description: "Javascript Formatter runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "javascript-minifier",
        name: "Javascript Minifier",
        description: "Javascript Minifier runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "json-formatter",
        name: "JSON Formatter",
        description: "JSON Formatter runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "json-to-typescript",
        name: "JSON To Typescript",
        description: "JSON To Typescript runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "jwt-decoder",
        name: "JWT Decoder",
        description: "JWT Decoder runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "keyboard-event-inspector",
        name: "Keyboard Event Inspector",
        description: "Keyboard Event Inspector runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "ai-token-counter",
        name: "AI Token Counter",
        description: "AI Token Counter runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "nanoid-generator",
        name: "NANOID Generator",
        description: "NANOID Generator runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "punycode-converter",
        name: "PUNYCODE Converter",
        description: "PUNYCODE Converter runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "query-string-builder",
        name: "Query String Builder",
        description: "Query String Builder runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "query-string-parser",
        name: "Query String Parser",
        description: "Query String Parser runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "random-ip-mac-generator",
        name: "Random IP MAC Generator",
        description: "Random IP MAC Generator runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "readme-generator",
        name: "Readme Generator",
        description: "Readme Generator runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "redirect-rule-generator",
        name: "Redirect Rule Generator",
        description: "Redirect Rule Generator runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "regex-escape",
        name: "REGEX Escape",
        description: "REGEX Escape runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "regex-explainer",
        name: "REGEX Explainer",
        description: "REGEX Explainer runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "regex-match-extractor",
        name: "REGEX Match Extractor",
        description: "REGEX Match Extractor runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "regex-pattern-library",
        name: "REGEX Pattern Library",
        description: "REGEX Pattern Library runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "regex-splitter",
        name: "REGEX Splitter",
        description: "REGEX Splitter runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "regex-tester",
        name: "REGEX Tester",
        description: "REGEX Tester runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "semver-calculator",
        name: "Semver Calculator",
        description: "Semver Calculator runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "sql-formatter",
        name: "SQL Formatter",
        description: "SQL Formatter runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "string-escaper",
        name: "String Escaper",
        description: "String Escaper runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "subnet-calculator",
        name: "Subnet Calculator",
        description: "Subnet Calculator runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "subnet-splitter",
        name: "Subnet Splitter",
        description: "Subnet Splitter runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "text-to-hex",
        name: "Text To HEX",
        description: "Text To HEX runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "tracking-link-cleaner",
        name: "Tracking Link Cleaner",
        description: "Tracking Link Cleaner runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "typescript-to-javascript",
        name: "Typescript To Javascript",
        description: "Typescript To Javascript runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "unicode-character-inspector",
        name: "Unicode Character Inspector",
        description: "Unicode Character Inspector runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "unicode-code-points",
        name: "Unicode Code Points",
        description: "Unicode Code Points runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "unicode-escape-converter",
        name: "Unicode Escape Converter",
        description: "Unicode Escape Converter runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "url-encoder",
        name: "URL Encoder",
        description: "URL Encoder runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "url-parser",
        name: "URL Parser",
        description: "URL Parser runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "user-agent-parser",
        name: "User Agent Parser",
        description: "User Agent Parser runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "utm-link-builder",
        name: "UTM Link Builder",
        description: "UTM Link Builder runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "uuid-generator",
        name: "UUID Generator",
        description: "UUID Generator runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "axios-code-generator",
        name: "Axios Code Generator",
        description: "Axios Code Generator runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "base64-decoder",
        name: "BASE64 Decoder",
        description: "BASE64 Decoder runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "css-minifier",
        name: "CSS Minifier",
        description: "CSS Minifier runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "hex-to-text",
        name: "HEX To Text",
        description: "HEX To Text runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "html-entity-decoder",
        name: "HTML Entity Decoder",
        description: "HTML Entity Decoder runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "html-minifier",
        name: "HTML Minifier",
        description: "HTML Minifier runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "httpie-command-generator",
        name: "Httpie Command Generator",
        description: "Httpie Command Generator runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "semver-parser",
        name: "Semver Parser",
        description: "Semver Parser runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "sql-minifier",
        name: "SQL Minifier",
        description: "SQL Minifier runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "text-to-ascii-codes",
        name: "Text To ASCII Codes",
        description: "Text To ASCII Codes runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "text-to-binary",
        name: "Text To Binary",
        description: "Text To Binary runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "text-to-octal",
        name: "Text To Octal",
        description: "Text To Octal runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "url-decoder",
        name: "URL Decoder",
        description: "URL Decoder runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "utm-remover",
        name: "UTM Remover",
        description: "UTM Remover runs in your browser. Files stay on this device.",
        category: "developer"
    },
    {
        slug: "dotenv-ini-converter",
        name: "Dotenv Ini Converter",
        description: "Dotenv Ini Converter runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "average-calculator",
        name: "Average Calculator",
        description: "Average Calculator runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "csv-analyzer",
        name: "CSV Analyzer",
        description: "CSV Analyzer runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "csv-cleaner",
        name: "CSV Cleaner",
        description: "CSV Cleaner runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "csv-delimiter-converter",
        name: "CSV Delimiter Converter",
        description: "CSV Delimiter Converter runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "csv-diff",
        name: "CSV Diff",
        description: "CSV Diff runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "csv-duplicate-rows",
        name: "CSV Duplicate Rows",
        description: "CSV Duplicate Rows runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "csv-formatter",
        name: "CSV Formatter",
        description: "CSV Formatter runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "csv-join",
        name: "CSV Join",
        description: "CSV Join runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "csv-merge-columns",
        name: "CSV Merge Columns",
        description: "CSV Merge Columns runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "csv-missing-values",
        name: "CSV Missing Values",
        description: "CSV Missing Values runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "csv-pivot-table",
        name: "CSV Pivot Table",
        description: "CSV Pivot Table runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "csv-random-sample",
        name: "CSV Random Sample",
        description: "CSV Random Sample runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "csv-sort-filter",
        name: "CSV Sort Filter",
        description: "CSV Sort Filter runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "csv-split-column",
        name: "CSV Split Column",
        description: "CSV Split Column runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "csv-splitter",
        name: "CSV Splitter",
        description: "CSV Splitter runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "csv-to-xlsx",
        name: "CSV To XLSX",
        description: "CSV To XLSX runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "csv-json-converter",
        name: "CSV JSON Converter",
        description: "CSV JSON Converter runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "csv-to-sql",
        name: "CSV To SQL",
        description: "CSV To SQL runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "csv-transpose",
        name: "CSV Transpose",
        description: "CSV Transpose runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "csv-validator",
        name: "CSV Validator",
        description: "CSV Validator runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "excel-viewer",
        name: "Excel Viewer",
        description: "Excel Viewer runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "xlsx-to-csv",
        name: "XLSX To CSV",
        description: "XLSX To CSV runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "frequency-counter",
        name: "Frequency Counter",
        description: "Frequency Counter runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "geojson-viewer",
        name: "GEOJSON Viewer",
        description: "GEOJSON Viewer runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "gpx-kml-geojson-converter",
        name: "GPX KML GEOJSON Converter",
        description: "GPX KML GEOJSON Converter runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "html-table-to-csv",
        name: "HTML Table To CSV",
        description: "HTML Table To CSV runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "json-diff",
        name: "JSON Diff",
        description: "JSON Diff runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "json-flatten",
        name: "JSON Flatten",
        description: "JSON Flatten runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "json-sort-keys",
        name: "JSON Sort Keys",
        description: "JSON Sort Keys runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "json-minifier",
        name: "JSON Minifier",
        description: "JSON Minifier runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "json-schema-generator",
        name: "JSON Schema Generator",
        description: "JSON Schema Generator runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "json-string-escape",
        name: "JSON String Escape",
        description: "JSON String Escape runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "json-to-sql",
        name: "JSON To SQL",
        description: "JSON To SQL runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "json-to-xml",
        name: "JSON To XML",
        description: "JSON To XML runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "json-validator",
        name: "JSON Validator",
        description: "JSON Validator runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "json5-to-json",
        name: "Json5 To JSON",
        description: "Json5 To JSON runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "jsonpath-tester",
        name: "Jsonpath Tester",
        description: "Jsonpath Tester runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "linear-regression-calculator",
        name: "Linear Regression Calculator",
        description: "Linear Regression Calculator runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "mock-data-generator",
        name: "Mock Data Generator",
        description: "Mock Data Generator runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "ndjson-converter",
        name: "Ndjson Converter",
        description: "Ndjson Converter runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "normal-distribution-calculator",
        name: "Normal Distribution Calculator",
        description: "Normal Distribution Calculator runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "parquet-viewer",
        name: "Parquet Viewer",
        description: "Parquet Viewer runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "percentile-calculator",
        name: "Percentile Calculator",
        description: "Percentile Calculator runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "sql-in-clause-generator",
        name: "SQL In Clause Generator",
        description: "SQL In Clause Generator runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "sql-insert-generator",
        name: "SQL Insert Generator",
        description: "SQL Insert Generator runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "standard-deviation-calculator",
        name: "Standard Deviation Calculator",
        description: "Standard Deviation Calculator runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "statistics-calculator",
        name: "Statistics Calculator",
        description: "Statistics Calculator runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "table-format-converter",
        name: "Table Format Converter",
        description: "Table Format Converter runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "toml-json-converter",
        name: "TOML JSON Converter",
        description: "TOML JSON Converter runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "weighted-average-calculator",
        name: "Weighted Average Calculator",
        description: "Weighted Average Calculator runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "xml-formatter",
        name: "XML Formatter",
        description: "XML Formatter runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "xml-to-json",
        name: "XML To JSON",
        description: "XML To JSON runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "xml-validator",
        name: "XML Validator",
        description: "XML Validator runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "xpath-tester",
        name: "Xpath Tester",
        description: "Xpath Tester runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "yaml-json-converter",
        name: "YAML JSON Converter",
        description: "YAML JSON Converter runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "csv-to-tsv",
        name: "CSV To TSV",
        description: "CSV To TSV runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "json-string-unescape",
        name: "JSON String Unescape",
        description: "JSON String Unescape runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "json-to-csv",
        name: "JSON To CSV",
        description: "JSON To CSV runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "json-unflatten",
        name: "JSON Unflatten",
        description: "JSON Unflatten runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "mock-csv-generator",
        name: "Mock CSV Generator",
        description: "Mock CSV Generator runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "mock-json-generator",
        name: "Mock JSON Generator",
        description: "Mock JSON Generator runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "tsv-to-csv",
        name: "TSV To CSV",
        description: "TSV To CSV runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "yaml-formatter",
        name: "YAML Formatter",
        description: "YAML Formatter runs in your browser. Files stay on this device.",
        category: "data"
    },
    {
        slug: "line-numbers",
        name: "Line Numbers",
        description: "Line Numbers runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "add-prefix-suffix",
        name: "Add Prefix Suffix",
        description: "Add Prefix Suffix runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "ascii-art-banner",
        name: "ASCII Art Banner",
        description: "ASCII Art Banner runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "braille-translator",
        name: "Braille Translator",
        description: "Braille Translator runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "case-converter",
        name: "Case Converter",
        description: "Case Converter runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "classical-ciphers",
        name: "Classical Ciphers",
        description: "Encrypt or decrypt text with a Caesar shift or ROT13. Runs in your browser — nothing is uploaded.",
        category: "text"
    },
    {
        slug: "docx-to-markdown",
        name: "DOCX To Markdown",
        description: "DOCX To Markdown runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "duplicate-word-finder",
        name: "Duplicate Word Finder",
        description: "Duplicate Word Finder runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "extract-emails",
        name: "Extract Emails",
        description: "Extract Emails runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "email-list-cleaner",
        name: "Email List Cleaner",
        description: "Email List Cleaner runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "epub-to-text",
        name: "EPUB To Text",
        description: "EPUB To Text runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "find-and-replace",
        name: "Find And Replace",
        description: "Find And Replace runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "html-to-markdown",
        name: "HTML To Markdown",
        description: "HTML To Markdown runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "join-split-lines",
        name: "Join Split Lines",
        description: "Join Split Lines runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "letter-frequency",
        name: "LETTER Frequency",
        description: "LETTER Frequency runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "lorem-ipsum-generator",
        name: "Lorem Ipsum Generator",
        description: "Lorem Ipsum Generator runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "mail-merge",
        name: "Mail Merge",
        description: "Mail Merge runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "markdown-diff",
        name: "Markdown Diff",
        description: "Markdown Diff runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "markdown-editor",
        name: "Markdown Editor",
        description: "Markdown Editor runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "markdown-formatter",
        name: "Markdown Formatter",
        description: "Markdown Formatter runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "markdown-link-extractor",
        name: "Markdown Link Extractor",
        description: "Markdown Link Extractor runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "markdown-table-generator",
        name: "Markdown Table Generator",
        description: "Markdown Table Generator runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "markdown-toc-generator",
        name: "Markdown Toc Generator",
        description: "Markdown Toc Generator runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "markdown-to-html",
        name: "Markdown To HTML",
        description: "Markdown To HTML runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "morse-code-translator",
        name: "Morse Code Translator",
        description: "Morse Code Translator runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "nato-phonetic-alphabet",
        name: "Nato Phonetic Alphabet",
        description: "Nato Phonetic Alphabet runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "palindrome-checker",
        name: "Palindrome Checker",
        description: "Palindrome Checker runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "remove-diacritics",
        name: "Remove Diacritics",
        description: "Remove Diacritics runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "repeated-phrase-finder",
        name: "Repeated Phrase Finder",
        description: "Repeated Phrase Finder runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "reverse-text",
        name: "Reverse Text",
        description: "Reverse Text runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "rich-text-to-markdown",
        name: "Rich Text To Markdown",
        description: "Rich Text To Markdown runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "rot13",
        name: "Rot13",
        description: "Rot13 runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "slug-generator",
        name: "Slug Generator",
        description: "Slug Generator runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "smart-quotes-to-straight",
        name: "Smart Quotes To Straight",
        description: "Smart Quotes To Straight runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "strip-html-tags",
        name: "Strip HTML Tags",
        description: "Strip HTML Tags runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "text-analyzer",
        name: "Text Analyzer",
        description: "Text Analyzer runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "text-cleaner",
        name: "Text Cleaner",
        description: "Text Cleaner runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "text-diff",
        name: "Text Diff",
        description: "Text Diff runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "text-repeater",
        name: "Text Repeater",
        description: "Text Repeater runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "transliterator",
        name: "Transliterator",
        description: "Transliterator runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "typing-speed-test",
        name: "Typing Speed Test",
        description: "Typing Speed Test runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "unicode-normalizer",
        name: "Unicode Normalizer",
        description: "Unicode Normalizer runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "whitespace-visualizer",
        name: "Whitespace Visualizer",
        description: "Whitespace Visualizer runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "word-counter",
        name: "Word Counter",
        description: "Word Counter runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "word-cloud-generator",
        name: "Word Cloud Generator",
        description: "Word Cloud Generator runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "word-wrap",
        name: "Word Wrap",
        description: "Word Wrap runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "camel-case",
        name: "Camel Case",
        description: "Camel Case runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "character-counter",
        name: "Character Counter",
        description: "Character Counter runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "constant-case",
        name: "Constant Case",
        description: "Constant Case runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "dot-case",
        name: "Dot Case",
        description: "Dot Case runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "extract-hashtags",
        name: "Extract Hashtags",
        description: "Extract Hashtags runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "extract-mentions",
        name: "Extract Mentions",
        description: "Extract Mentions runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "extract-numbers",
        name: "Extract Numbers",
        description: "Extract Numbers runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "extract-phone-numbers",
        name: "Extract Phone Numbers",
        description: "Extract Phone Numbers runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "kebab-case",
        name: "Kebab Case",
        description: "Kebab Case runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "line-counter",
        name: "Line Counter",
        description: "Line Counter runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "lowercase",
        name: "Lowercase",
        description: "Lowercase runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "markdown-preview",
        name: "Markdown Preview",
        description: "Markdown Preview runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "paragraph-counter",
        name: "Paragraph Counter",
        description: "Paragraph Counter runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "pascal-case",
        name: "Pascal Case",
        description: "Pascal Case runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "path-case",
        name: "Path Case",
        description: "Path Case runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "reading-time-calculator",
        name: "Reading Time Calculator",
        description: "Reading Time Calculator runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "remove-duplicate-lines",
        name: "Remove Duplicate Lines",
        description: "Remove Duplicate Lines runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "remove-empty-lines",
        name: "Remove Empty Lines",
        description: "Remove Empty Lines runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "remove-extra-spaces",
        name: "Remove Extra Spaces",
        description: "Remove Extra Spaces runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "reverse-lines",
        name: "Reverse Lines",
        description: "Reverse Lines runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "sentence-case",
        name: "Sentence Case",
        description: "Sentence Case runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "sentence-counter",
        name: "Sentence Counter",
        description: "Sentence Counter runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "shuffle-lines",
        name: "Shuffle Lines",
        description: "Shuffle Lines runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "snake-case",
        name: "Snake Case",
        description: "Snake Case runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "sort-lines",
        name: "Sort Lines",
        description: "Sort Lines runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "title-case",
        name: "Title Case",
        description: "Title Case runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "trim-whitespace",
        name: "Trim Whitespace",
        description: "Trim Whitespace runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "uppercase",
        name: "Uppercase",
        description: "Uppercase runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "extract-urls",
        name: "Extract Urls",
        description: "Extract Urls runs in your browser. Files stay on this device.",
        category: "text"
    },
    {
        slug: "background-generator",
        name: "Background Generator",
        description: "Background Generator runs in your browser. Files stay on this device.",
        category: "design"
    },
    {
        slug: "border-radius-generator",
        name: "Border Radius Generator",
        description: "Border Radius Generator runs in your browser. Files stay on this device.",
        category: "design"
    },
    {
        slug: "box-shadow-generator",
        name: "Box Shadow Generator",
        description: "Box Shadow Generator runs in your browser. Files stay on this device.",
        category: "design"
    },
    {
        slug: "clip-path-maker",
        name: "Clip Path Maker",
        description: "Clip Path Maker runs in your browser. Files stay on this device.",
        category: "design"
    },
    {
        slug: "color-blindness-simulator",
        name: "Color Blindness Simulator",
        description: "Color Blindness Simulator runs in your browser. Files stay on this device.",
        category: "design"
    },
    {
        slug: "color-converter",
        name: "Color Converter",
        description: "Color Converter runs in your browser. Files stay on this device.",
        category: "design"
    },
    {
        slug: "color-gamut-checker",
        name: "Color Gamut Checker",
        description: "Color Gamut Checker runs in your browser. Files stay on this device.",
        category: "design"
    },
    {
        slug: "color-mixer",
        name: "Color Mixer",
        description: "Color Mixer runs in your browser. Files stay on this device.",
        category: "design"
    },
    {
        slug: "palette-generator",
        name: "Palette Generator",
        description: "Palette Generator runs in your browser. Files stay on this device.",
        category: "design"
    },
    {
        slug: "color-temperature-converter",
        name: "Color Temperature Converter",
        description: "Color Temperature Converter runs in your browser. Files stay on this device.",
        category: "design"
    },
    {
        slug: "contrast-checker",
        name: "Contrast Checker",
        description: "Contrast Checker runs in your browser. Files stay on this device.",
        category: "design"
    },
    {
        slug: "css-blob-generator",
        name: "CSS Blob Generator",
        description: "CSS Blob Generator runs in your browser. Files stay on this device.",
        category: "design"
    },
    {
        slug: "css-button-generator",
        name: "CSS Button Generator",
        description: "CSS Button Generator runs in your browser. Files stay on this device.",
        category: "design"
    },
    {
        slug: "css-clamp-generator",
        name: "CSS Clamp Generator",
        description: "CSS Clamp Generator runs in your browser. Files stay on this device.",
        category: "design"
    },
    {
        slug: "css-filter-from-color",
        name: "CSS Filter From Color",
        description: "CSS Filter From Color runs in your browser. Files stay on this device.",
        category: "design"
    },
    {
        slug: "css-gradient-generator",
        name: "CSS Gradient Generator",
        description: "CSS Gradient Generator runs in your browser. Files stay on this device.",
        category: "design"
    },
    {
        slug: "css-grid-generator",
        name: "CSS Grid Generator",
        description: "CSS Grid Generator runs in your browser. Files stay on this device.",
        category: "design"
    },
    {
        slug: "css-keyframes-generator",
        name: "CSS Keyframes Generator",
        description: "CSS Keyframes Generator runs in your browser. Files stay on this device.",
        category: "design"
    },
    {
        slug: "css-loader-generator",
        name: "CSS Loader Generator",
        description: "CSS Loader Generator runs in your browser. Files stay on this device.",
        category: "design"
    },
    {
        slug: "css-noise-generator",
        name: "CSS Noise Generator",
        description: "CSS Noise Generator runs in your browser. Files stay on this device.",
        category: "design"
    },
    {
        slug: "css-pattern-generator",
        name: "CSS Pattern Generator",
        description: "CSS Pattern Generator runs in your browser. Files stay on this device.",
        category: "design"
    },
    {
        slug: "css-triangle-generator",
        name: "CSS Triangle Generator",
        description: "CSS Triangle Generator runs in your browser. Files stay on this device.",
        category: "design"
    },
    {
        slug: "cubic-bezier-editor",
        name: "Cubic Bezier Editor",
        description: "Cubic Bezier Editor runs in your browser. Files stay on this device.",
        category: "design"
    },
    {
        slug: "dark-mode-palette-generator",
        name: "Dark Mode Palette Generator",
        description: "Dark Mode Palette Generator runs in your browser. Files stay on this device.",
        category: "design"
    },
    {
        slug: "dashed-border-generator",
        name: "Dashed Border Generator",
        description: "Dashed Border Generator runs in your browser. Files stay on this device.",
        category: "design"
    },
    {
        slug: "flexbox-playground",
        name: "Flexbox Playground",
        description: "Flexbox Playground runs in your browser. Files stay on this device.",
        category: "design"
    },
    {
        slug: "font-pairing",
        name: "Font Pairing",
        description: "Font Pairing runs in your browser. Files stay on this device.",
        category: "design"
    },
    {
        slug: "font-preview",
        name: "Font Preview",
        description: "Font Preview runs in your browser. Files stay on this device.",
        category: "design"
    },
    {
        slug: "glassmorphism-generator",
        name: "Glassmorphism Generator",
        description: "Glassmorphism Generator runs in your browser. Files stay on this device.",
        category: "design"
    },
    {
        slug: "golden-ratio-calculator",
        name: "Golden Ratio Calculator",
        description: "Golden Ratio Calculator runs in your browser. Files stay on this device.",
        category: "design"
    },
    {
        slug: "gradient-text-generator",
        name: "Gradient Text Generator",
        description: "Gradient Text Generator runs in your browser. Files stay on this device.",
        category: "design"
    },
    {
        slug: "grid-snap-calculator",
        name: "Grid Snap Calculator",
        description: "Grid Snap Calculator runs in your browser. Files stay on this device.",
        category: "design"
    },
    {
        slug: "mesh-gradient-generator",
        name: "Mesh Gradient Generator",
        description: "Mesh Gradient Generator runs in your browser. Files stay on this device.",
        category: "design"
    },
    {
        slug: "neo-brutalism-generator",
        name: "Neo Brutalism Generator",
        description: "Neo Brutalism Generator runs in your browser. Files stay on this device.",
        category: "design"
    },
    {
        slug: "neumorphism-generator",
        name: "Neumorphism Generator",
        description: "Neumorphism Generator runs in your browser. Files stay on this device.",
        category: "design"
    },
    {
        slug: "noise-texture-generator",
        name: "Noise Texture Generator",
        description: "Noise Texture Generator runs in your browser. Files stay on this device.",
        category: "design"
    },
    {
        slug: "pixel-art-editor",
        name: "Pixel Art Editor",
        description: "Pixel Art Editor runs in your browser. Files stay on this device.",
        category: "design"
    },
    {
        slug: "px-rem-em-converter",
        name: "Px Rem Em Converter",
        description: "Px Rem Em Converter runs in your browser. Files stay on this device.",
        category: "design"
    },
    {
        slug: "random-color-generator",
        name: "Random Color Generator",
        description: "Random Color Generator runs in your browser. Files stay on this device.",
        category: "design"
    },
    {
        slug: "scrollbar-styler",
        name: "Scrollbar Styler",
        description: "Scrollbar Styler runs in your browser. Files stay on this device.",
        category: "design"
    },
    {
        slug: "pattern-generator",
        name: "Pattern Generator",
        description: "Pattern Generator runs in your browser. Files stay on this device.",
        category: "design"
    },
    {
        slug: "spacing-scale-generator",
        name: "Spacing Scale Generator",
        description: "Spacing Scale Generator runs in your browser. Files stay on this device.",
        category: "design"
    },
    {
        slug: "svg-blob-generator",
        name: "SVG Blob Generator",
        description: "SVG Blob Generator runs in your browser. Files stay on this device.",
        category: "design"
    },
    {
        slug: "svg-inspector",
        name: "SVG Inspector",
        description: "SVG Inspector runs in your browser. Files stay on this device.",
        category: "design"
    },
    {
        slug: "svg-optimizer",
        name: "SVG Optimizer",
        description: "SVG Optimizer runs in your browser. Files stay on this device.",
        category: "design"
    },
    {
        slug: "svg-path-editor",
        name: "SVG Path Editor",
        description: "SVG Path Editor runs in your browser. Files stay on this device.",
        category: "design"
    },
    {
        slug: "svg-sprite-builder",
        name: "SVG Sprite Builder",
        description: "SVG Sprite Builder runs in your browser. Files stay on this device.",
        category: "design"
    },
    {
        slug: "svg-to-png",
        name: "SVG To PNG",
        description: "SVG To PNG runs in your browser. Files stay on this device.",
        category: "design"
    },
    {
        slug: "svg-to-react-component",
        name: "SVG To React Component",
        description: "SVG To React Component runs in your browser. Files stay on this device.",
        category: "design"
    },
    {
        slug: "svg-viewer",
        name: "SVG Viewer",
        description: "SVG Viewer runs in your browser. Files stay on this device.",
        category: "design"
    },
    {
        slug: "svg-wave-generator",
        name: "SVG Wave Generator",
        description: "SVG Wave Generator runs in your browser. Files stay on this device.",
        category: "design"
    },
    {
        slug: "text-shadow-generator",
        name: "Text Shadow Generator",
        description: "Text Shadow Generator runs in your browser. Files stay on this device.",
        category: "design"
    },
    {
        slug: "type-scale-generator",
        name: "Type Scale Generator",
        description: "Type Scale Generator runs in your browser. Files stay on this device.",
        category: "design"
    },
    {
        slug: "viewport-unit-calculator",
        name: "Viewport Unit Calculator",
        description: "Viewport Unit Calculator runs in your browser. Files stay on this device.",
        category: "design"
    },
    {
        slug: "responsive-font-calculator",
        name: "Responsive Font Calculator",
        description: "Responsive Font Calculator runs in your browser. Files stay on this device.",
        category: "design"
    },
    {
        slug: "svg-to-jpg",
        name: "SVG To JPG",
        description: "SVG To JPG runs in your browser. Files stay on this device.",
        category: "design"
    },
    {
        slug: "svg-to-webp",
        name: "SVG To WEBP",
        description: "SVG To WEBP runs in your browser. Files stay on this device.",
        category: "design"
    },
    {
        slug: "add-subtract-days",
        name: "Add Subtract Days",
        description: "Add Subtract Days runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "scientific-calculator-pro",
        name: "Scientific Calculator Pro",
        description: "Scientific Calculator Pro runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "age-calculator",
        name: "Age Calculator",
        description: "Age Calculator runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "shape-area-volume",
        name: "Shape Area Volume",
        description: "Shape Area Volume runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "aspect-ratio-calculator",
        name: "Aspect Ratio Calculator",
        description: "Aspect Ratio Calculator runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "basic-calculator",
        name: "Basic Calculator",
        description: "Basic Calculator runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "big-number-calculator",
        name: "Big Number Calculator",
        description: "Big Number Calculator runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "bitwise-calculator",
        name: "Bitwise Calculator",
        description: "Bitwise Calculator runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "bmi-calculator",
        name: "BMI Calculator",
        description: "BMI Calculator runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "body-fat-calculator",
        name: "Body Fat Calculator",
        description: "Body Fat Calculator runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "calorie-calculator",
        name: "Calorie Calculator",
        description: "Calorie Calculator runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "cooking-converter",
        name: "Cooking Converter",
        description: "Cooking Converter runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "countdown-timer",
        name: "Countdown Timer",
        description: "Countdown Timer runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "date-difference-calculator",
        name: "Date Difference Calculator",
        description: "Date Difference Calculator runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "date-format-converter",
        name: "Date Format Converter",
        description: "Date Format Converter runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "day-of-week-finder",
        name: "Day Of Week Finder",
        description: "Day Of Week Finder runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "dice-roller",
        name: "Dice Roller",
        description: "Dice Roller runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "dpi-print-size-calculator",
        name: "DPI Print Size Calculator",
        description: "DPI Print Size Calculator runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "due-date-calculator",
        name: "Due Date Calculator",
        description: "Due Date Calculator runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "duration-calculator",
        name: "Duration Calculator",
        description: "Duration Calculator runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "electricity-cost-calculator",
        name: "Electricity Cost Calculator",
        description: "Electricity Cost Calculator runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "event-countdown",
        name: "Event Countdown",
        description: "Event Countdown runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "exponent-root-calculator",
        name: "Exponent Root Calculator",
        description: "Exponent Root Calculator runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "factorial-calculator",
        name: "Factorial Calculator",
        description: "Factorial Calculator runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "final-grade-calculator",
        name: "Final Grade Calculator",
        description: "Final Grade Calculator runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "fraction-calculator",
        name: "Fraction Calculator",
        description: "Fraction Calculator runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "fuel-cost-calculator",
        name: "Fuel Cost Calculator",
        description: "Fuel Cost Calculator runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "gcd-lcm-calculator",
        name: "Gcd Lcm Calculator",
        description: "Gcd Lcm Calculator runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "gpa-calculator",
        name: "Gpa Calculator",
        description: "Gpa Calculator runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "week-number",
        name: "Week Number",
        description: "Week Number runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "linear-equation-solver",
        name: "Linear Equation Solver",
        description: "Linear Equation Solver runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "logarithm-calculator",
        name: "Logarithm Calculator",
        description: "Logarithm Calculator runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "matrix-calculator",
        name: "Matrix Calculator",
        description: "Matrix Calculator runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "modulo-calculator",
        name: "Modulo Calculator",
        description: "Modulo Calculator runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "number-base-converter",
        name: "Number Base Converter",
        description: "Number Base Converter runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "number-to-words",
        name: "Number To Words",
        description: "Number To Words runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "ohms-law",
        name: "Ohms Law",
        description: "Ohms Law runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "percentage-calculator",
        name: "Percentage Calculator",
        description: "Percentage Calculator runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "permutation-combination",
        name: "Permutation Combination",
        description: "Permutation Combination runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "pomodoro-timer",
        name: "Pomodoro Timer",
        description: "Pomodoro Timer runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "prime-checker",
        name: "Prime Checker",
        description: "Prime Checker runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "printable-calendar",
        name: "Printable Calendar",
        description: "Printable Calendar runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "probability-calculator",
        name: "Probability Calculator",
        description: "Probability Calculator runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "proportion-calculator",
        name: "Proportion Calculator",
        description: "Proportion Calculator runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "quadratic-equation-solver",
        name: "Quadratic Equation Solver",
        description: "Quadratic Equation Solver runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "random-name-generator",
        name: "Random Name Generator",
        description: "Random Name Generator runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "random-number-generator",
        name: "Random Number Generator",
        description: "Random Number Generator runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "random-picker",
        name: "Random Picker",
        description: "Random Picker runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "random-team-generator",
        name: "Random Team Generator",
        description: "Random Team Generator runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "ratio-calculator",
        name: "Ratio Calculator",
        description: "Ratio Calculator runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "relative-time-calculator",
        name: "Relative Time Calculator",
        description: "Relative Time Calculator runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "resistor-color-code",
        name: "Resistor Color Code",
        description: "Resistor Color Code runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "roman-numeral-converter",
        name: "Roman Numeral Converter",
        description: "Roman Numeral Converter runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "rounding-calculator",
        name: "Rounding Calculator",
        description: "Rounding Calculator runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "running-pace-calculator",
        name: "Running Pace Calculator",
        description: "Running Pace Calculator runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "scientific-calculator",
        name: "Scientific Calculator",
        description: "Scientific Calculator runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "scientific-notation",
        name: "Scientific Notation",
        description: "Scientific Notation runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "resolution-calculator",
        name: "Resolution Calculator",
        description: "Resolution Calculator runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "shoe-size-converter",
        name: "Shoe Size Converter",
        description: "Shoe Size Converter runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "significant-figures",
        name: "Significant Figures",
        description: "Significant Figures runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "sleep-calculator",
        name: "Sleep Calculator",
        description: "Sleep Calculator runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "speed-distance-time",
        name: "Speed Distance Time",
        description: "Speed Distance Time runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "stopwatch",
        name: "Stopwatch",
        description: "Start, stop, reset and record lap times with millisecond precision. Runs in your browser — nothing is uploaded.",
        category: "calc"
    },
    {
        slug: "time-calculator",
        name: "Time Calculator",
        description: "Time Calculator runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "time-card-calculator",
        name: "Time Card Calculator",
        description: "Time Card Calculator runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "time-zone-converter",
        name: "Time Zone Converter",
        description: "Time Zone Converter runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "todays-date",
        name: "Todays Date",
        description: "Todays Date runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "triangle-calculator",
        name: "Triangle Calculator",
        description: "Triangle Calculator runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "unit-converter",
        name: "Unit Converter",
        description: "Unit Converter runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "unit-price-comparison",
        name: "Unit Price Comparison",
        description: "Unit Price Comparison runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "timestamp-converter",
        name: "Timestamp Converter",
        description: "Timestamp Converter runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "working-days-calculator",
        name: "Working Days Calculator",
        description: "Working Days Calculator runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "world-clock",
        name: "World Clock",
        description: "World Clock runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "area-converter",
        name: "Area Converter",
        description: "Area Converter runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "circle-calculator",
        name: "Circle Calculator",
        description: "Circle Calculator runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "cst-time-now",
        name: "Cst Time Now",
        description: "Cst Time Now runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "est-time-now",
        name: "Est Time Now",
        description: "Est Time Now runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "pst-time-now",
        name: "Pst Time Now",
        description: "Pst Time Now runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "unix-timestamp-converter",
        name: "Unix Timestamp Converter",
        description: "Unix Timestamp Converter runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "data-size-converter",
        name: "Data Size Converter",
        description: "Data Size Converter runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "est-to-utc",
        name: "Est To UTC",
        description: "Est To UTC runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "weeks-in-a-year",
        name: "Weeks In A Year",
        description: "Weeks In A Year runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "length-converter",
        name: "Length Converter",
        description: "Length Converter runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "percentage-change-calculator",
        name: "Percentage Change Calculator",
        description: "Percentage Change Calculator runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "pst-to-cst",
        name: "Pst To Cst",
        description: "Pst To Cst runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "speed-converter",
        name: "Speed Converter",
        description: "Speed Converter runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "temperature-converter",
        name: "Temperature Converter",
        description: "Temperature Converter runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "volume-converter",
        name: "Volume Converter",
        description: "Volume Converter runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "weight-converter",
        name: "Weight Converter",
        description: "Weight Converter runs in your browser. Files stay on this device.",
        category: "calc"
    },
    {
        slug: "argon2-hash",
        name: "ARGON2 Hash",
        description: "ARGON2 Hash runs in your browser. Files stay on this device.",
        category: "security"
    },
    {
        slug: "backup-codes-generator",
        name: "Backup Codes Generator",
        description: "Backup Codes Generator runs in your browser. Files stay on this device.",
        category: "security"
    },
    {
        slug: "bcrypt-generator",
        name: "BCRYPT Generator",
        description: "BCRYPT Generator runs in your browser. Files stay on this device.",
        category: "security"
    },
    {
        slug: "browser-fingerprint-viewer",
        name: "Browser Fingerprint Viewer",
        description: "Browser Fingerprint Viewer runs in your browser. Files stay on this device.",
        category: "security"
    },
    {
        slug: "csr-generator",
        name: "Csr Generator",
        description: "Csr Generator runs in your browser. Files stay on this device.",
        category: "security"
    },
    {
        slug: "crypto-recipe-workbench",
        name: "Crypto Recipe Workbench",
        description: "Crypto Recipe Workbench runs in your browser. Files stay on this device.",
        category: "security"
    },
    {
        slug: "csp-generator",
        name: "Csp Generator",
        description: "Csp Generator runs in your browser. Files stay on this device.",
        category: "security"
    },
    {
        slug: "email-header-analyzer",
        name: "Email Header Analyzer",
        description: "Email Header Analyzer runs in your browser. Files stay on this device.",
        category: "security"
    },
    {
        slug: "encrypt-file",
        name: "Encrypt File",
        description: "Encrypt File runs in your browser. Files stay on this device.",
        category: "security"
    },
    {
        slug: "encrypt-text",
        name: "Encrypt Text",
        description: "Encrypt Text runs in your browser. Files stay on this device.",
        category: "security"
    },
    {
        slug: "encrypted-share-link",
        name: "Encrypted Share Link",
        description: "Encrypted Share Link runs in your browser. Files stay on this device.",
        category: "security"
    },
    {
        slug: "hash-generator",
        name: "Hash Generator",
        description: "Hash Generator runs in your browser. Files stay on this device.",
        category: "security"
    },
    {
        slug: "hash-identifier",
        name: "Hash Identifier",
        description: "Hash Identifier runs in your browser. Files stay on this device.",
        category: "security"
    },
    {
        slug: "homoglyph-detector",
        name: "Homoglyph Detector",
        description: "Homoglyph Detector runs in your browser. Files stay on this device.",
        category: "security"
    },
    {
        slug: "image-steganography",
        name: "Image Steganography",
        description: "Image Steganography runs in your browser. Files stay on this device.",
        category: "security"
    },
    {
        slug: "jwk-pem-converter",
        name: "Jwk PEM Converter",
        description: "Jwk PEM Converter runs in your browser. Files stay on this device.",
        category: "security"
    },
    {
        slug: "jwt-generator",
        name: "JWT Generator",
        description: "JWT Generator runs in your browser. Files stay on this device.",
        category: "security"
    },
    {
        slug: "key-pair-generator",
        name: "Key Pair Generator",
        description: "Key Pair Generator runs in your browser. Files stay on this device.",
        category: "security"
    },
    {
        slug: "luhn-card-validator",
        name: "LUHN Card Validator",
        description: "LUHN Card Validator runs in your browser. Files stay on this device.",
        category: "security"
    },
    {
        slug: "office-metadata-remover",
        name: "Office Metadata Remover",
        description: "Office Metadata Remover runs in your browser. Files stay on this device.",
        category: "security"
    },
    {
        slug: "passphrase-generator",
        name: "Passphrase Generator",
        description: "Passphrase Generator runs in your browser. Files stay on this device.",
        category: "security"
    },
    {
        slug: "password-generator",
        name: "Password Generator",
        description: "Password Generator runs in your browser. Files stay on this device.",
        category: "security"
    },
    {
        slug: "password-strength-checker",
        name: "Password Strength Checker",
        description: "Password Strength Checker runs in your browser. Files stay on this device.",
        category: "security"
    },
    {
        slug: "pem-der-converter",
        name: "PEM DER Converter",
        description: "PEM DER Converter runs in your browser. Files stay on this device.",
        category: "security"
    },
    {
        slug: "exif-remover",
        name: "EXIF Remover",
        description: "EXIF Remover runs in your browser. Files stay on this device.",
        category: "security"
    },
    {
        slug: "exif-viewer",
        name: "EXIF Viewer",
        description: "EXIF Viewer runs in your browser. Files stay on this device.",
        category: "security"
    },
    {
        slug: "pin-generator",
        name: "Pin Generator",
        description: "Pin Generator runs in your browser. Files stay on this device.",
        category: "security"
    },
    {
        slug: "random-bytes-generator",
        name: "Random Bytes Generator",
        description: "Random Bytes Generator runs in your browser. Files stay on this device.",
        category: "security"
    },
    {
        slug: "random-string-generator",
        name: "Random String Generator",
        description: "Random String Generator runs in your browser. Files stay on this device.",
        category: "security"
    },
    {
        slug: "security-headers-analyzer",
        name: "Security Headers Analyzer",
        description: "Security Headers Analyzer runs in your browser. Files stay on this device.",
        category: "security"
    },
    {
        slug: "ssh-key-fingerprint",
        name: "SSH Key Fingerprint",
        description: "SSH Key Fingerprint runs in your browser. Files stay on this device.",
        category: "security"
    },
    {
        slug: "suspicious-url-analyzer",
        name: "Suspicious URL Analyzer",
        description: "Suspicious URL Analyzer runs in your browser. Files stay on this device.",
        category: "security"
    },
    {
        slug: "text-redactor",
        name: "Text Redactor",
        description: "Text Redactor runs in your browser. Files stay on this device.",
        category: "security"
    },
    {
        slug: "totp-generator",
        name: "TOTP Generator",
        description: "Generate RFC 6238 2FA codes and otpauth:// QR codes in your browser using Web Crypto. Secrets never leave this device.",
        category: "security"
    },
    {
        slug: "certificate-decoder",
        name: "Certificate Decoder",
        description: "Certificate Decoder runs in your browser. Files stay on this device.",
        category: "security"
    },
    {
        slug: "decrypt-file",
        name: "Decrypt File",
        description: "Decrypt File runs in your browser. Files stay on this device.",
        category: "security"
    },
    {
        slug: "decrypt-text",
        name: "Decrypt Text",
        description: "Decrypt Text runs in your browser. Files stay on this device.",
        category: "security"
    },
    {
        slug: "file-checksum",
        name: "File Checksum",
        description: "File Checksum runs in your browser. Files stay on this device.",
        category: "security"
    },
    {
        slug: "jwt-expiry-inspector",
        name: "JWT Expiry Inspector",
        description: "JWT Expiry Inspector runs in your browser. Files stay on this device.",
        category: "security"
    },
    {
        slug: "random-hex-generator",
        name: "Random HEX Generator",
        description: "Random HEX Generator runs in your browser. Files stay on this device.",
        category: "security"
    },
    {
        slug: "rsa-key-generator",
        name: "RSA Key Generator",
        description: "RSA Key Generator runs in your browser. Files stay on this device.",
        category: "security"
    },
    {
        slug: "secret-key-generator",
        name: "Secret Key Generator",
        description: "Secret Key Generator runs in your browser. Files stay on this device.",
        category: "security"
    },
    {
        slug: "ssh-key-generator",
        name: "SSH Key Generator",
        description: "SSH Key Generator runs in your browser. Files stay on this device.",
        category: "security"
    },
    {
        slug: "amount-in-words",
        name: "Amount In Words",
        description: "Amount In Words runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "barcode-generator",
        name: "Barcode Generator",
        description: "Barcode Generator runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "break-even-calculator",
        name: "Break EVEN Calculator",
        description: "Break EVEN Calculator runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "business-card-maker",
        name: "Business Card Maker",
        description: "Business Card Maker runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "business-model-canvas",
        name: "Business Model Canvas",
        description: "Business Model Canvas runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "cagr-calculator",
        name: "Cagr Calculator",
        description: "Cagr Calculator runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "cash-flow-forecast",
        name: "Cash Flow Forecast",
        description: "Cash Flow Forecast runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "commission-calculator",
        name: "Commission Calculator",
        description: "Commission Calculator runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "compound-interest-calculator",
        name: "Compound Interest Calculator",
        description: "Compound Interest Calculator runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "conversion-rate-calculator",
        name: "Conversion Rate Calculator",
        description: "Conversion Rate Calculator runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "cpc-calculator",
        name: "Cpc Calculator",
        description: "Cpc Calculator runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "cpm-calculator",
        name: "Cpm Calculator",
        description: "Cpm Calculator runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "ctr-calculator",
        name: "Ctr Calculator",
        description: "Ctr Calculator runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "currency-formatter",
        name: "Currency Formatter",
        description: "Currency Formatter runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "depreciation-calculator",
        name: "Depreciation Calculator",
        description: "Depreciation Calculator runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "discount-calculator",
        name: "Discount Calculator",
        description: "Discount Calculator runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "email-signature-generator",
        name: "Email Signature Generator",
        description: "Email Signature Generator runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "eoq-calculator",
        name: "Eoq Calculator",
        description: "Eoq Calculator runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "expense-report",
        name: "Expense Report",
        description: "Expense Report runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "freelance-rate-calculator",
        name: "Freelance Rate Calculator",
        description: "Freelance Rate Calculator runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "gantt-chart-maker",
        name: "Gantt Chart Maker",
        description: "Gantt Chart Maker runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "iban-validator",
        name: "IBAN Validator",
        description: "IBAN Validator runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "inflation-calculator",
        name: "Inflation Calculator",
        description: "Inflation Calculator runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "invoice-generator",
        name: "Invoice Generator",
        description: "Invoice Generator runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "label-sheet-printer",
        name: "Label Sheet Printer",
        description: "Label Sheet Printer runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "loan-calculator",
        name: "Loan Calculator",
        description: "Loan Calculator runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "meeting-cost-calculator",
        name: "Meeting Cost Calculator",
        description: "Meeting Cost Calculator runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "mortgage-calculator",
        name: "Mortgage Calculator",
        description: "Mortgage Calculator runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "nda-generator",
        name: "Nda Generator",
        description: "Nda Generator runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "net-worth-calculator",
        name: "Net Worth Calculator",
        description: "Net Worth Calculator runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "npv-irr-calculator",
        name: "Npv Irr Calculator",
        description: "Npv Irr Calculator runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "payback-period-calculator",
        name: "Payback Period Calculator",
        description: "Payback Period Calculator runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "privacy-policy-generator",
        name: "Privacy Policy Generator",
        description: "Privacy Policy Generator runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "profit-margin-calculator",
        name: "Profit Margin Calculator",
        description: "Profit Margin Calculator runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "qr-code-scanner",
        name: "QR Code Scanner",
        description: "QR Code Scanner runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "receipt-scanner",
        name: "Receipt Scanner",
        description: "Receipt Scanner runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "revenue-calculator",
        name: "Revenue Calculator",
        description: "Revenue Calculator runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "roas-calculator",
        name: "Roas Calculator",
        description: "Roas Calculator runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "roi-calculator",
        name: "Roi Calculator",
        description: "Roi Calculator runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "rule-of-72",
        name: "Rule Of 72",
        description: "Rule Of 72 runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "saas-metrics-calculator",
        name: "Saas Metrics Calculator",
        description: "Saas Metrics Calculator runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "salary-converter",
        name: "Salary Converter",
        description: "Salary Converter runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "savings-goal-calculator",
        name: "Savings Goal Calculator",
        description: "Savings Goal Calculator runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "simple-interest-calculator",
        name: "Simple Interest Calculator",
        description: "Simple Interest Calculator runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "split-bill-calculator",
        name: "Split Bill Calculator",
        description: "Split Bill Calculator runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "timesheet-to-invoice",
        name: "Timesheet To Invoice",
        description: "Timesheet To Invoice runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "tip-calculator",
        name: "Tip Calculator",
        description: "Tip Calculator runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "vat-sales-tax-calculator",
        name: "VAT Sales Tax Calculator",
        description: "VAT Sales Tax Calculator runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "vat-number-validator",
        name: "VAT Number Validator",
        description: "VAT Number Validator runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "vcard-qr-code",
        name: "Vcard QR Code",
        description: "Vcard QR Code runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "wifi-qr-code",
        name: "WIFI QR Code",
        description: "WIFI QR Code runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "credit-note-generator",
        name: "Credit Note Generator",
        description: "Credit Note Generator runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "ean-13-barcode",
        name: "EAN 13 Barcode",
        description: "EAN 13 Barcode runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "emi-calculator",
        name: "Emi Calculator",
        description: "Emi Calculator runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "markup-calculator",
        name: "Markup Calculator",
        description: "Markup Calculator runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "packing-slip-generator",
        name: "Packing Slip Generator",
        description: "Packing Slip Generator runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "proforma-invoice",
        name: "Proforma Invoice",
        description: "Proforma Invoice runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "purchase-order-generator",
        name: "Purchase Order Generator",
        description: "Purchase Order Generator runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "quote-generator",
        name: "Quote Generator",
        description: "Quote Generator runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "receipt-generator",
        name: "Receipt Generator",
        description: "Receipt Generator runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "simple-bill-generator",
        name: "Simple Bill Generator",
        description: "Simple Bill Generator runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "sip-calculator",
        name: "Sip Calculator",
        description: "Sip Calculator runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "swot-analysis",
        name: "Swot Analysis",
        description: "Swot Analysis runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "upc-a-barcode",
        name: "UPC A Barcode",
        description: "UPC A Barcode runs in your browser. Files stay on this device.",
        category: "business"
    },
    {
        slug: "blank-character-copier",
        name: "Blank Character Copier",
        description: "Blank Character Copier runs in your browser. Files stay on this device.",
        category: "social"
    },
    {
        slug: "email-subject-tester",
        name: "Email Subject Tester",
        description: "Email Subject Tester runs in your browser. Files stay on this device.",
        category: "social"
    },
    {
        slug: "emoji-picker",
        name: "Emoji Picker",
        description: "Emoji Picker runs in your browser. Files stay on this device.",
        category: "social"
    },
    {
        slug: "fancy-text-generator",
        name: "Fancy Text Generator",
        description: "Fancy Text Generator runs in your browser. Files stay on this device.",
        category: "social"
    },
    {
        slug: "fancy-to-plain-text",
        name: "Fancy To Plain Text",
        description: "Fancy To Plain Text runs in your browser. Files stay on this device.",
        category: "social"
    },
    {
        slug: "hashtag-formatter",
        name: "Hashtag Formatter",
        description: "Hashtag Formatter runs in your browser. Files stay on this device.",
        category: "social"
    },
    {
        slug: "hashtag-suggester",
        name: "Hashtag Suggester",
        description: "Hashtag Suggester runs in your browser. Files stay on this device.",
        category: "social"
    },
    {
        slug: "headline-analyzer",
        name: "Headline Analyzer",
        description: "Headline Analyzer runs in your browser. Files stay on this device.",
        category: "social"
    },
    {
        slug: "caption-formatter",
        name: "Caption Formatter",
        description: "Caption Formatter runs in your browser. Files stay on this device.",
        category: "social"
    },
    {
        slug: "keyword-density-checker",
        name: "Keyword Density Checker",
        description: "Keyword Density Checker runs in your browser. Files stay on this device.",
        category: "social"
    },
    {
        slug: "link-in-bio-builder",
        name: "Link In Bio Builder",
        description: "Link In Bio Builder runs in your browser. Files stay on this device.",
        category: "social"
    },
    {
        slug: "meta-tag-generator",
        name: "Meta Tag Generator",
        description: "Meta Tag Generator runs in your browser. Files stay on this device.",
        category: "social"
    },
    {
        slug: "open-graph-preview",
        name: "Open Graph Preview",
        description: "Open Graph Preview runs in your browser. Files stay on this device.",
        category: "social"
    },
    {
        slug: "profile-picture-maker",
        name: "Profile Picture Maker",
        description: "Profile Picture Maker runs in your browser. Files stay on this device.",
        category: "social"
    },
    {
        slug: "qr-code-generator",
        name: "QR Code Generator",
        description: "QR Code Generator runs in your browser. Files stay on this device.",
        category: "social"
    },
    {
        slug: "quote-card-maker",
        name: "Quote Card Maker",
        description: "Quote Card Maker runs in your browser. Files stay on this device.",
        category: "social"
    },
    {
        slug: "robots-txt-generator",
        name: "Robots.txt Generator",
        description: "Create robots.txt allow and disallow rules with an optional sitemap URL, then copy or download the file — stays on this device.",
        category: "social"
    },
    {
        slug: "rss-feed-viewer",
        name: "RSS Feed Viewer",
        description: "RSS Feed Viewer runs in your browser. Files stay on this device.",
        category: "social"
    },
    {
        slug: "schema-markup-generator",
        name: "Schema Markup Generator",
        description: "Schema Markup Generator runs in your browser. Files stay on this device.",
        category: "social"
    },
    {
        slug: "serp-snippet-preview",
        name: "Serp Snippet Preview",
        description: "Serp Snippet Preview runs in your browser. Files stay on this device.",
        category: "social"
    },
    {
        slug: "short-video-safe-zones",
        name: "Short Video Safe Zones",
        description: "Short Video Safe Zones runs in your browser. Files stay on this device.",
        category: "social"
    },
    {
        slug: "sitemap-xml-generator",
        name: "Sitemap XML Generator",
        description: "Sitemap XML Generator runs in your browser. Files stay on this device.",
        category: "social"
    },
    {
        slug: "social-image-maker",
        name: "Social Image Maker",
        description: "Social Image Maker runs in your browser. Files stay on this device.",
        category: "social"
    },
    {
        slug: "social-character-counter",
        name: "Social Character Counter",
        description: "Count characters, Unicode graphemes, hashtags, and X t.co URL weights across X/Twitter, Bluesky, Threads, Instagram, LinkedIn, TikTok, and YouTube — stays on this device.",
        category: "social"
    },
    {
        slug: "social-image-resizer",
        name: "Social Image Resizer",
        description: "Social Image Resizer runs in your browser. Files stay on this device.",
        category: "social"
    },
    {
        slug: "social-image-size-guide",
        name: "Social Image Size Guide",
        description: "Social Image Size Guide runs in your browser. Files stay on this device.",
        category: "social"
    },
    {
        slug: "thread-splitter",
        name: "Thread Splitter",
        description: "Thread Splitter runs in your browser. Files stay on this device.",
        category: "social"
    },
    {
        slug: "youtube-chapters-formatter",
        name: "Youtube Chapters Formatter",
        description: "Format, shift, sort, and validate YouTube video chapter timestamps against YouTube rules in your browser — text stays on this device.",
        category: "social"
    },
    {
        slug: "bold-text-generator",
        name: "Bold Text Generator",
        description: "Convert letters and numbers to bold serif or sans-serif Unicode text for posts and bios — stays on this device.",
        category: "social"
    },
    {
        slug: "bubble-text-generator",
        name: "Bubble Text Generator",
        description: "Bubble Text Generator runs in your browser. Files stay on this device.",
        category: "social"
    },
    {
        slug: "cursive-text-generator",
        name: "Cursive Text Generator",
        description: "Convert plain text into Unicode cursive and calligraphic script styles in your browser — text stays on this device.",
        category: "social"
    },
    {
        slug: "facebook-cover-image",
        name: "Facebook Cover Image",
        description: "Create or resize Facebook cover images (851 × 315, Group, Event) with safe-zone guides in your browser — files stay on this device.",
        category: "social"
    },
    {
        slug: "instagram-carousel-splitter",
        name: "Instagram Carousel Splitter",
        description: "Instagram Carousel Splitter runs in your browser. Files stay on this device.",
        category: "social"
    },
    {
        slug: "instagram-post-image",
        name: "Instagram Post Image",
        description: "Instagram Post Image runs in your browser. Files stay on this device.",
        category: "social"
    },
    {
        slug: "instagram-story-image",
        name: "Instagram Story Image",
        description: "Instagram Story Image runs in your browser. Files stay on this device.",
        category: "social"
    },
    {
        slug: "italic-text-generator",
        name: "Italic Text Generator",
        description: "Italic Text Generator runs in your browser. Files stay on this device.",
        category: "social"
    },
    {
        slug: "line-break-formatter",
        name: "Line Break Formatter",
        description: "Line Break Formatter runs in your browser. Files stay on this device.",
        category: "social"
    },
    {
        slug: "linkedin-banner-image",
        name: "Linkedin Banner Image",
        description: "Linkedin Banner Image runs in your browser. Files stay on this device.",
        category: "social"
    },
    {
        slug: "linkedin-post-image",
        name: "Linkedin Post Image",
        description: "Linkedin Post Image runs in your browser. Files stay on this device.",
        category: "social"
    },
    {
        slug: "open-graph-image-maker",
        name: "Open Graph Image Maker",
        description: "Open Graph Image Maker runs in your browser. Files stay on this device.",
        category: "social"
    },
    {
        slug: "pinterest-pin-image",
        name: "Pinterest Pin Image",
        description: "Pinterest Pin Image runs in your browser. Files stay on this device.",
        category: "social"
    },
    {
        slug: "small-caps-generator",
        name: "Small Caps Generator",
        description: "Small Caps Generator runs in your browser. Files stay on this device.",
        category: "social"
    },
    {
        slug: "strikethrough-text",
        name: "Strikethrough Text",
        description: "Strikethrough Text runs in your browser. Files stay on this device.",
        category: "social"
    },
    {
        slug: "upside-down-text",
        name: "Upside Down Text",
        description: "Upside Down Text runs in your browser. Files stay on this device.",
        category: "social"
    },
    {
        slug: "x-header-image",
        name: "X Header Image",
        description: "X Header Image runs in your browser. Files stay on this device.",
        category: "social"
    },
    {
        slug: "x-post-image",
        name: "X Post Image",
        description: "X Post Image runs in your browser. Files stay on this device.",
        category: "social"
    },
    {
        slug: "youtube-banner-image",
        name: "Youtube Banner Image",
        description: "Youtube Banner Image runs in your browser. Files stay on this device.",
        category: "social"
    },
    {
        slug: "youtube-thumbnail-image",
        name: "Youtube Thumbnail Image",
        description: "Youtube Thumbnail Image runs in your browser. Files stay on this device.",
        category: "social"
    },
    {
        slug: "apk-inspector",
        name: "Apk Inspector",
        description: "Apk Inspector runs in your browser. Files stay on this device.",
        category: "files"
    },
    {
        slug: "batch-file-rename",
        name: "Batch File Rename",
        description: "Batch File Rename runs in your browser. Files stay on this device.",
        category: "files"
    },
    {
        slug: "batch-image-processor",
        name: "Batch Image Processor",
        description: "Batch Image Processor runs in your browser. Files stay on this device.",
        category: "files"
    },
    {
        slug: "bom-remover",
        name: "Bom Remover",
        description: "Bom Remover runs in your browser. Files stay on this device.",
        category: "files"
    },
    {
        slug: "checksum-file-tool",
        name: "Checksum File Tool",
        description: "Checksum File Tool runs in your browser. Files stay on this device.",
        category: "files"
    },
    {
        slug: "dummy-file-generator",
        name: "Dummy File Generator",
        description: "Dummy File Generator runs in your browser. Files stay on this device.",
        category: "files"
    },
    {
        slug: "duplicate-file-finder",
        name: "Duplicate File Finder",
        description: "Duplicate File Finder runs in your browser. Files stay on this device.",
        category: "files"
    },
    {
        slug: "eml-viewer",
        name: "Eml Viewer",
        description: "Eml Viewer runs in your browser. Files stay on this device.",
        category: "files"
    },
    {
        slug: "file-compare",
        name: "File Compare",
        description: "File Compare runs in your browser. Files stay on this device.",
        category: "files"
    },
    {
        slug: "file-inspector",
        name: "File Inspector",
        description: "File Inspector runs in your browser. Files stay on this device.",
        category: "files"
    },
    {
        slug: "file-splitter-joiner",
        name: "File Splitter Joiner",
        description: "File Splitter Joiner runs in your browser. Files stay on this device.",
        category: "files"
    },
    {
        slug: "folder-size-analyzer",
        name: "Folder Size Analyzer",
        description: "Folder Size Analyzer runs in your browser. Files stay on this device.",
        category: "files"
    },
    {
        slug: "folder-tree-generator",
        name: "Folder Tree Generator",
        description: "Folder Tree Generator runs in your browser. Files stay on this device.",
        category: "files"
    },
    {
        slug: "gzip-tool",
        name: "GZIP Tool",
        description: "GZIP Tool runs in your browser. Files stay on this device.",
        category: "files"
    },
    {
        slug: "hex-viewer",
        name: "HEX Viewer",
        description: "HEX Viewer runs in your browser. Files stay on this device.",
        category: "files"
    },
    {
        slug: "ics-calendar-tool",
        name: "ICS Calendar Tool",
        description: "ICS Calendar Tool runs in your browser. Files stay on this device.",
        category: "files"
    },
    {
        slug: "notebook-viewer",
        name: "Notebook Viewer",
        description: "Notebook Viewer runs in your browser. Files stay on this device.",
        category: "files"
    },
    {
        slug: "line-ending-converter",
        name: "Line Ending Converter",
        description: "Line Ending Converter runs in your browser. Files stay on this device.",
        category: "files"
    },
    {
        slug: "mime-type-lookup",
        name: "MIME Type Lookup",
        description: "MIME Type Lookup runs in your browser. Files stay on this device.",
        category: "files"
    },
    {
        slug: "odt-viewer",
        name: "Odt Viewer",
        description: "Odt Viewer runs in your browser. Files stay on this device.",
        category: "files"
    },
    {
        slug: "encrypted-zip-creator",
        name: "Encrypted Zip Creator",
        description: "Encrypted Zip Creator runs in your browser. Files stay on this device.",
        category: "files"
    },
    {
        slug: "pe-elf-inspector",
        name: "Pe Elf Inspector",
        description: "Pe Elf Inspector runs in your browser. Files stay on this device.",
        category: "files"
    },
    {
        slug: "plist-viewer",
        name: "Plist Viewer",
        description: "Plist Viewer runs in your browser. Files stay on this device.",
        category: "files"
    },
    {
        slug: "text-encoding-converter",
        name: "Text Encoding Converter",
        description: "Text Encoding Converter runs in your browser. Files stay on this device.",
        category: "files"
    },
    {
        slug: "torrent-file-inspector",
        name: "Torrent File Inspector",
        description: "Torrent File Inspector runs in your browser. Files stay on this device.",
        category: "files"
    },
    {
        slug: "vcf-contacts-converter",
        name: "VCF Contacts Converter",
        description: "VCF Contacts Converter runs in your browser. Files stay on this device.",
        category: "files"
    },
    {
        slug: "docx-viewer",
        name: "DOCX Viewer",
        description: "DOCX Viewer runs in your browser. Files stay on this device.",
        category: "files"
    },
    {
        slug: "zip-browser",
        name: "Zip Browser",
        description: "Zip Browser runs in your browser. Files stay on this device.",
        category: "files"
    },
    {
        slug: "zip-extractor",
        name: "Zip Extractor",
        description: "Zip Extractor runs in your browser. Files stay on this device.",
        category: "files"
    },
    {
        slug: "zip-maker",
        name: "Zip Maker",
        description: "Zip Maker runs in your browser. Files stay on this device.",
        category: "files"
    },
    {
        slug: "file-type-detector",
        name: "File Type Detector",
        description: "File Type Detector runs in your browser. Files stay on this device.",
        category: "files"
    },
    {
        slug: "folder-overview",
        name: "Folder Overview",
        description: "Folder Overview runs in your browser. Files stay on this device.",
        category: "files"
    },
    {
        slug: "outlook-msg-viewer",
        name: "Outlook Msg Viewer",
        description: "Outlook Msg Viewer runs in your browser. Files stay on this device.",
        category: "files"
    }
];
