import type { ToolSeoContent } from "@/components/shared/tool-seo-section";

// Below-the-fold SEO/how-to content for each tool page, keyed by its canonical
// path. Kept separate from the page components so the copy can be reviewed
// and updated without touching the tool UI itself.
export const TOOL_SEO_CONTENT: Record<string, ToolSeoContent> = {
    "/json-formatter": {
        toolName: "JSON Formatter",
        pagePath: "/json-formatter",
        what: "The JSON Formatter beautifies, validates, and repairs JSON in your browser. Paste minified or broken JSON and it pretty-prints it with 2-space indentation, then lets you switch between a raw code editor, an interactive tree view, and — for arrays of objects — an editable spreadsheet-style table. Built-in auto-repair (via jsonrepair) fixes common mistakes like trailing commas, single quotes, and unquoted keys before falling back to strict parsing.",
        steps: [
            "Paste or type your JSON into the source panel on the left.",
            "Run the format action to pretty-print it with 2-space indentation.",
            "Switch to the tree view to explore nested objects, or the table view if your JSON is an array of objects.",
            "Toggle word wrap or font size from the settings menu if long lines are hard to read.",
            "Copy the formatted result or download it as a .json file.",
        ],
        errors: [
            {
                title: "Unexpected token in JSON",
                description: "Raised when a comma, quote, or bracket is missing. The formatter first tries to auto-repair common issues (trailing commas, single quotes, unquoted keys) before showing this — if it still fails, check the exact character position it points to.",
            },
            {
                title: "Unexpected end of JSON input",
                description: "The JSON was cut off — usually a missing closing } or ] at the end of the pasted text.",
            },
        ],
        faqs: [
            { question: "Does the JSON formatter upload my data anywhere?", answer: "No. Parsing, repairing, and formatting all happen in your browser with JavaScript — your JSON never leaves your device." },
            { question: "Can it fix broken JSON automatically?", answer: "Yes, for common mistakes like trailing commas, single-quoted strings, and unquoted keys. It falls back to strict parsing for anything more broken than that." },
            { question: "What's the difference between the tree view and the table view?", answer: "The tree view lets you expand and collapse nested objects and arrays. The table view only appears when your JSON is an array of objects, and shows each field as an editable column." },
            { question: "Can I convert JSON to YAML or CSV?", answer: "Yes. Use Convert in the source toolbar. JSON to CSV needs an object or an array of objects; nested values are written into their cell as JSON text." },
            { question: "Can I format multiple JSON documents at once?", answer: "Yes — paste several JSON documents back to back and the formatter parses and pretty-prints each one separately." },
            { question: "How is this different from other online JSON formatters?", answer: "It runs entirely client-side with no upload step, includes an editable tree/table view instead of plain text, and auto-repairs many syntax mistakes instead of only reporting them." },
        ],
        relatedHrefs: ["/yaml-formatter", "/xml-formatter", "/editor", "/dummy"],
    },

    "/yaml-formatter": {
        toolName: "YAML Formatter",
        pagePath: "/yaml-formatter",
        what: "The YAML Formatter parses and re-indents YAML in your browser using js-yaml, the same parser many Node.js tools rely on. It re-serializes your document with consistent indentation, catching structural mistakes that are easy to miss by eye since YAML relies on whitespace instead of brackets.",
        steps: [
            "Paste your YAML into the source panel.",
            "Run the format action to re-indent and normalize it.",
            "Read the syntax-highlighted output in the code viewer.",
            "Fix any reported indentation or structure errors and re-format.",
            "Copy the result or download it as a .yaml file.",
        ],
        errors: [
            { title: "Bad indentation of a mapping entry", description: "YAML is whitespace-sensitive; a key indented with a different number of spaces than its siblings breaks the block. Mixing tabs and spaces is a common cause." },
            { title: "End of the stream or a document separator is expected", description: "Usually means a value wasn't quoted where it needed to be — colons or dashes inside plain strings can be misread as YAML syntax." },
        ],
        faqs: [
            { question: "Why does my YAML fail to parse but the same data works as JSON?", answer: "YAML uses indentation instead of braces, so a single stray space or a mixed tab/space indent changes the structure. Try the JSON Formatter if you just need to validate the data itself." },
            { question: "Does it support multiple documents in one file (--- separators)?", answer: "Yes — js-yaml, the parser behind this tool, supports document separators as well as anchors and aliases." },
            { question: "Can I convert YAML to JSON here?", answer: "Yes. Choose Convert → YAML to JSON in the source toolbar and the JSON Formatter opens with the converted data. Multi-document YAML becomes one JSON document per --- section." },
            { question: "Is my YAML sent anywhere for validation?", answer: "No, parsing happens entirely in your browser via the js-yaml library." },
        ],
        relatedHrefs: ["/json-formatter", "/xml-formatter", "/editor"],
    },

    "/xml-formatter": {
        toolName: "XML Formatter",
        pagePath: "/xml-formatter",
        what: "The XML Formatter cleans up minified or inconsistently indented XML and displays the result in a syntax-highlighted code viewer. It works for generic XML documents, configuration files, and feeds.",
        steps: [
            "Paste your XML into the source panel.",
            "Run the format action to re-indent nested elements.",
            "Review the highlighted output for unclosed or mismatched tags.",
            "Copy the formatted XML or download it as a .xml file.",
            "For Android layout files specifically, use the Android XML viewer instead for attribute-aware highlighting.",
        ],
        errors: [
            { title: "Unclosed tag", description: "Every opening tag needs a matching closing tag (or a self-closing / at the end); the formatter fails on the first mismatch it finds." },
            { title: "Text content does not match the XML structure", description: "Usually a stray < or & character that needs to be escaped (&lt; / &amp;) inside element text." },
        ],
        faqs: [
            { question: "Does this validate my XML against a schema (XSD/DTD)?", answer: "No — it checks that tags are well-formed and re-indents the document, but doesn't validate against an external schema." },
            { question: "What's the difference between this and the Android XML viewer?", answer: "The Android XML viewer adds attribute-aware highlighting for Android layout/resource files; this one is a general-purpose XML formatter for any document." },
            { question: "Can I format SVG files here?", answer: "SVG is valid XML, but use the dedicated SVG Viewer instead — it also renders the graphic, not just the markup." },
            { question: "Is my XML uploaded anywhere?", answer: "No, formatting runs entirely in your browser." },
        ],
        relatedHrefs: ["/android-xml-viewer", "/svg-viewer", "/html-preview"],
    },

    "/html-preview": {
        toolName: "HTML Live Preview",
        pagePath: "/html-preview",
        what: "The HTML Live Preview renders your markup in a sandboxed iframe as you type, with one-click toggles for Bootstrap 5.3 and the Tailwind CDN so you can prototype against either framework without a build step. JavaScript inside your HTML runs too, so interactive snippets behave like they would in a real page.",
        steps: [
            "Paste or write your HTML in the source panel.",
            "Toggle \"BS\" for Bootstrap 5 or \"TW\" for Tailwind if your markup depends on either framework's classes.",
            "Watch the preview pane update as you type.",
            "Use \"Full Page\" to open the rendered result in its own browser tab.",
            "Download the HTML file or copy it to your clipboard when you're done.",
        ],
        errors: [
            { title: "Styles from Bootstrap/Tailwind aren't applying", description: "Make sure the matching toggle (BS or TW) is switched on — without it, only your own inline styles and <style> tags are used." },
            { title: "My script tag doesn't run as expected", description: "The preview loads your HTML into a fresh, sandboxed iframe document. Scripts run, but they can't reach the parent page, and cookies and localStorage are unavailable because the frame has its own isolated origin." },
        ],
        faqs: [
            { question: "Is the preview sandboxed?", answer: "Yes. Your HTML renders in an iframe sandboxed with a unique, opaque origin, so scripts in it can't read this site's cookies, storage, or page content. The Full Page view uses the same sandbox." },
            { question: "Can I preview Bootstrap and Tailwind together?", answer: "Yes, both toggles can be enabled at once, though the two frameworks' default styles may conflict as they would on any real page." },
            { question: "Does it support live reload for external files?", answer: "No — this is a single-document previewer; it doesn't fetch or watch external HTML/CSS/JS files." },
            { question: "Is my HTML sent to a server to render?", answer: "No, everything renders locally in your browser via an iframe." },
        ],
        relatedHrefs: ["/xml-formatter", "/svg-viewer", "/editor"],
    },

    "/svg-viewer": {
        toolName: "SVG Viewer",
        pagePath: "/svg-viewer",
        what: "The SVG Viewer renders your SVG markup directly in the browser, alongside a syntax-highlighted view of the underlying code, so you can check paths, viewBox sizing, and colors before dropping the graphic into a project.",
        steps: [
            "Paste your SVG markup, including the outer <svg> tag, into the source panel.",
            "The preview pane renders it immediately — there's no separate \"run\" step.",
            "Adjust attributes like viewBox, width, or fill and watch the preview update.",
            "Copy the SVG markup or download it as a .svg file.",
        ],
        errors: [
            { title: "This SVG could not be rendered", description: "The markup must be well-formed XML with an <svg> root element. An unclosed tag, an unescaped & or a missing root element stops the whole image from rendering." },
            { title: "The graphic looks cropped or the wrong size", description: "Check the viewBox values — SVG scales to fit its container based on viewBox, not the raw width/height attributes." },
        ],
        faqs: [
            { question: "Can I edit the SVG and see changes live?", answer: "Yes, the preview updates as you type in the source panel." },
            { question: "Do scripts inside the SVG run?", answer: "No. The SVG is displayed as an image, which disables scripts, event handlers and external resource loading, so previewing an untrusted file is safe. CSS and SMIL animations still play." },
            { question: "Does it optimize or minify my SVG?", answer: "No, this is a viewer, not an optimizer — use the source editor to clean up unnecessary attributes manually." },
            { question: "Can I convert SVG to PNG here?", answer: "Not on this page — download the SVG and convert it with an image tool if you need a raster format." },
        ],
        relatedHrefs: ["/xml-formatter", "/html-preview", "/draw"],
    },

    "/csv-viewer": {
        toolName: "CSV Viewer",
        pagePath: "/csv-viewer",
        what: "The CSV Viewer turns comma-separated text into an editable spreadsheet-style table, using the first row as column headers. Edit cells directly in the table and the underlying CSV text updates automatically.",
        steps: [
            "Paste your CSV data into the source panel, with the header row first.",
            "Switch to the table view to see it as a spreadsheet.",
            "Click any cell to edit its value directly.",
            "Copy the CSV text or download it as a .csv file when you're done.",
        ],
        errors: [
            { title: "Unterminated quoted field", description: "A value opens with a double quote but never closes it, so the rest of the file is read as one cell. Close the quote, and write a literal quote inside a quoted value as two quotes (\"\")." },
            { title: "First row is treated as data instead of headers", description: "The table always uses row 1 as column names; if your file doesn't have a header row, add one before pasting." },
        ],
        faqs: [
            { question: "Does it handle quoted fields with commas inside them?", answer: "Yes. Parsing follows RFC 4180, so quoted fields can contain commas, line breaks and escaped quotes (\"\"), and they are quoted again correctly when you edit the table and export." },
            { question: "Can I convert CSV to JSON?", answer: "Yes. Choose Convert → CSV to JSON in the source toolbar; each row becomes an object keyed by the header row." },
            { question: "Can I edit cells and export the changes?", answer: "Yes, editing a cell in the table updates the CSV text immediately, which you can then copy or download." },
            { question: "What delimiter does it expect?", answer: "Comma-separated values; semicolon- or tab-separated files will need to be converted first." },
            { question: "Is my CSV uploaded anywhere?", answer: "No, parsing and editing happen entirely in your browser." },
        ],
        relatedHrefs: ["/json-formatter", "/dummy", "/editor"],
    },

    "/markdown-preview": {
        toolName: "Markdown Preview",
        pagePath: "/markdown-preview",
        what: "The Markdown Preview renders GitHub-flavored Markdown — including tables, task lists, and strikethrough — as you type, using the same remark-gfm rules many README renderers use.",
        steps: [
            "Write or paste your Markdown into the source panel.",
            "Watch the formatted preview update on the right.",
            "Use GFM syntax like tables, - [ ] task lists, and ~~strikethrough~~ as needed.",
            "Copy the raw Markdown or download it as a .md file.",
        ],
        errors: [
            { title: "My embedded HTML isn't showing up", description: "Raw HTML tags inside Markdown are shown as plain text rather than rendered, since the previewer doesn't execute embedded HTML for safety." },
            { title: "My table isn't rendering as a table", description: "GFM tables need a header row followed by a separator row of dashes (|---|---|); without it, the pipes are treated as plain text." },
        ],
        faqs: [
            { question: "Does it support GitHub-flavored Markdown (tables, checkboxes)?", answer: "Yes, via remark-gfm — tables, task lists, and strikethrough all render." },
            { question: "Can I preview a README.md exactly as GitHub would show it?", answer: "Very closely, since it uses the same GFM extensions, though GitHub's own CSS and emoji handling can differ slightly." },
            { question: "Will inline HTML in my Markdown render?", answer: "No, HTML tags are shown as literal text rather than executed." },
            { question: "Is my Markdown sent to a server to render?", answer: "No, rendering happens locally with react-markdown." },
        ],
        relatedHrefs: ["/html-preview", "/editor", "/docs"],
    },

    "/android-xml-viewer": {
        toolName: "Android XML Viewer",
        pagePath: "/android-xml-viewer",
        what: "The Android XML Viewer adds attribute-aware syntax highlighting for Android layout and resource files — the XML that defines Views, dimensions, and styles in native Android projects.",
        steps: [
            "Paste your layout or resource XML (e.g. activity_main.xml) into the source panel.",
            "Review the highlighted attributes and structure in the viewer.",
            "Fix any unclosed tags or malformed attribute values.",
            "Copy the XML or download it.",
        ],
        errors: [
            { title: "Unclosed tag", description: "Every View or resource element needs a matching close (or self-closing /) — the same rule as any XML document." },
            { title: "Namespace prefix not recognized", description: "Attributes like android:layout_width rely on the xmlns:android declaration on the root element; make sure it's present if you're pasting a fragment." },
        ],
        faqs: [
            { question: "Is this different from the generic XML formatter?", answer: "Yes, it highlights Android-specific attributes and structure; use the plain XML Formatter for other kinds of XML." },
            { question: "Can I preview the actual layout visually?", answer: "No, this shows the XML source with highlighting, not a rendered Android UI." },
            { question: "Does it validate against Android's attribute schema?", answer: "No, it checks that the XML itself is well-formed, not that every attribute value is valid for its View type." },
        ],
        relatedHrefs: ["/xml-formatter", "/json-formatter", "/editor"],
    },

    "/react-preview": {
        toolName: "React (JSX) Viewer",
        pagePath: "/react-preview",
        what: "The React (JSX/TSX) viewer gives you syntax-highlighted, formatted code for React components — useful for cleaning up minified or oddly-indented JSX before pasting it into a project. It formats and highlights code; it does not execute or render the component live.",
        steps: [
            "Paste your JSX or TSX code into the source panel.",
            "Run the format action to apply Prettier's formatting rules.",
            "Read the syntax-highlighted result in the code viewer.",
            "Copy the formatted code or download it as a file.",
        ],
        errors: [
            { title: "Format action does nothing or throws a parse error", description: "The formatter expects valid JSX/TSX syntax; an unclosed tag or mismatched bracket stops it from formatting the file." },
        ],
        faqs: [
            { question: "Does this render my component live?", answer: "No — it formats and highlights the code only. Use a sandbox like CodeSandbox or your own dev server to render components." },
            { question: "Does it support TypeScript syntax (TSX)?", answer: "Yes, formatting uses Prettier's Babel-TS parser, which understands both JSX and TypeScript." },
            { question: "Is my code uploaded anywhere?", answer: "No, formatting happens locally using Prettier compiled to run in the browser." },
        ],
        relatedHrefs: ["/editor", "/json-formatter", "/html-preview"],
    },

    "/time": {
        toolName: "Epoch Converter",
        pagePath: "/time",
        what: "The Epoch Converter turns Unix timestamps (seconds or milliseconds) into human-readable dates and back, with a searchable timezone picker and a 12/24-hour display toggle — built for debugging logs, JWTs, and API responses that use epoch time.",
        steps: [
            "Type a Unix timestamp, or a date string, into the input field.",
            "The converter detects whether you entered seconds or milliseconds and shows the parsed date instantly.",
            "Search for and select a timezone from the picker to see the same instant in a different region.",
            "Switch between 12-hour and 24-hour display using the clock format toggle.",
            "Use the +/- second controls to nudge the timestamp, or the date picker to jump to a specific day.",
        ],
        errors: [
            { title: "Invalid date format", description: "Shown when the input isn't a recognizable timestamp or date string; double-check for stray characters or an incomplete number." },
            { title: "Timezone not found", description: "Search using the city or region name (e.g. America/New_York) rather than an abbreviation like EST, since abbreviations are ambiguous across regions." },
        ],
        faqs: [
            { question: "Does it know whether I typed seconds or milliseconds?", answer: "Yes, it inspects the length/magnitude of the number you enter and parses it as seconds or milliseconds accordingly." },
            { question: "Can I convert a date to epoch time instead of the other way around?", answer: "Yes, the same input field accepts a human-readable date and shows its epoch value." },
            { question: "Does it support timezones other than UTC?", answer: "Yes, use the timezone picker to see the same moment displayed in any IANA timezone." },
            { question: "Is 'epoch time' the same as 'Unix time'?", answer: "Yes, both refer to the number of seconds (or milliseconds) since 00:00:00 UTC on January 1, 1970." },
            { question: "Is my timestamp sent anywhere?", answer: "No, all conversion happens locally in JavaScript using your browser's Date and Intl APIs." },
        ],
        relatedHrefs: ["/crypto", "/dummy", "/editor"],
    },

    "/crypto": {
        toolName: "UUID Generator",
        pagePath: "/crypto",
        what: "The UUID Generator creates version-4 (random) UUIDs — 128-bit identifiers formatted as 36-character strings — using your browser's built-in crypto.randomUUID() for cryptographically strong randomness, with a fallback for older browsers.",
        steps: [
            "Choose how many UUIDs to generate at once (1, 5, 10, 20, or 50).",
            "Click \"Generate New\" to create a fresh batch.",
            "Click the copy icon next to any UUID to copy it to your clipboard.",
            "Generate again whenever you need more — nothing is saved between visits.",
        ],
        errors: [
            { title: "UUIDs look different from what my database expects", description: "v4 UUIDs use the standard 8-4-4-4-12 hyphenated format; if your system expects a different UUID version (v1, v5) or no hyphens, you'll need to reformat or use a different generator." },
        ],
        faqs: [
            { question: "What UUID version does this generate?", answer: "Version 4 (random), the most common choice for generating unique IDs without coordination between systems." },
            { question: "Are these UUIDs cryptographically secure?", answer: "Yes, they're generated with crypto.randomUUID() where available, which uses the browser's secure random number generator." },
            { question: "Can two generated UUIDs collide?", answer: "Practically no — v4 UUIDs have 122 random bits, making collisions astronomically unlikely even at huge scale." },
            { question: "Are the UUIDs sent anywhere or logged?", answer: "No, generation happens entirely in your browser; nothing is transmitted or stored on our servers." },
        ],
        relatedHrefs: ["/password", "/time", "/dummy"],
    },

    "/password": {
        toolName: "Password Tool",
        pagePath: "/password",
        what: "The Password Tool has two parts: a generator that creates strong random passwords with configurable length and character sets, and a hash cracker that checks a password against a database of the top 1 million leaked passwords — entirely offline, using WebAssembly.",
        steps: [
            "Open the Generator tab to create a new password, adjusting length and character options as needed.",
            "Review the strength assessment shown alongside the generated password.",
            "Switch to the Hash Cracker tab to test a password against the leaked-password database.",
            "Wait for the WebAssembly engine and database to finish loading (shown by the \"Initializing\" indicator) before running a check.",
            "Copy the result you need.",
        ],
        errors: [
            { title: "\"Initializing engine and loading databases...\" never finishes", description: "This step downloads a WebAssembly module and a roughly 1M-entry password list; a slow connection or blocked request can leave it stuck. Try refreshing the page." },
            { title: "Password not found in database", description: "This means the password wasn't in the top 1 million most common leaked passwords, not that it's necessarily strong — always check the strength meter as well." },
        ],
        faqs: [
            { question: "Does the hash cracker send my password to a server?", answer: "No, the comparison runs locally in your browser via WebAssembly against a downloaded password list — nothing you type is transmitted." },
            { question: "How is password strength calculated?", answer: "It's based on length and character variety (uppercase, lowercase, numbers, symbols), shown alongside each generated password." },
            { question: "What does it mean if my password isn't found in the cracker?", answer: "It means it isn't one of the million most commonly leaked passwords, which is a good sign, but strength still depends on length and randomness." },
            { question: "Can I generate a password without symbols?", answer: "Yes, character set options (letters, numbers, symbols) are configurable in the Generator tab." },
        ],
        relatedHrefs: ["/crypto", "/time"],
    },

    "/dummy": {
        toolName: "Dummy File Generator",
        pagePath: "/dummy",
        what: "The Dummy File Generator creates placeholder files of an exact size and extension entirely in your browser — useful for testing upload limits, storage handling, or slow-network behavior without needing a real file lying around.",
        steps: [
            "Enter a file name and extension (e.g. test-file.bin).",
            "Set the target size and choose its unit — KB, MB, or GB.",
            "Click generate and watch the progress indicator.",
            "Cancel generation at any time if you change your mind.",
            "Save the generated file once it's ready.",
        ],
        errors: [
            { title: "Generation is slow or the tab feels unresponsive for large sizes", description: "Very large files (multiple GB) are built and held in browser memory before saving, so size is limited by your device's available RAM." },
            { title: "The downloaded file won't open in the target application", description: "The contents are placeholder bytes, not a valid file of that format — use it to test size and handling, not to open as real media." },
        ],
        faqs: [
            { question: "What's actually inside the generated file?", answer: "Placeholder byte content sized to exactly match your target size — it isn't a valid image, video, or document internally, just the right number of bytes." },
            { question: "Is there a maximum file size?", answer: "It's limited by your browser's available memory rather than a fixed cap — very large sizes (multiple GB) may be slow or fail on lower-memory devices." },
            { question: "Is the file uploaded anywhere during generation?", answer: "No, it's generated and saved locally; nothing is sent to a server." },
            { question: "Why would I need a fake file like this?", answer: "Common uses are testing upload size limits, verifying progress bars, or checking how an app handles large attachments without using real data." },
        ],
        relatedHrefs: ["/json-formatter", "/editor", "/crypto"],
    },

    "/editor": {
        toolName: "Code Editor",
        pagePath: "/editor",
        what: "The Code Editor is a Monaco-based editor — the same engine behind VS Code — with syntax highlighting for JSON, YAML, HTML, CSS, JavaScript, TypeScript, SQL, Python, and more, plus one-click formatting and local auto-save so you don't lose work on refresh.",
        steps: [
            "Pick a language from the format selector.",
            "Write or paste your code into the editor.",
            "Run the format action to apply language-appropriate formatting rules.",
            "Adjust font size, tab size, or word wrap from the settings menu.",
            "Download your file or copy its contents when you're done.",
        ],
        errors: [
            { title: "Formatting does nothing", description: "The format action only runs for languages with a configured formatter (JSON, YAML, SQL, and Prettier-supported languages); some languages are highlighted but not auto-formatted." },
            { title: "My work disappeared after closing the tab", description: "Content auto-saves to your browser's local storage, which is cleared if you clear site data or use a private/incognito window." },
        ],
        faqs: [
            { question: "Which languages does the editor support?", answer: "Syntax highlighting covers JSON, YAML, HTML, CSS, JavaScript, TypeScript, SQL, Python, Go, Rust, C++, Java, and more; auto-formatting is available for the most common ones." },
            { question: "Is my code saved anywhere besides my browser?", answer: "No, auto-save uses local storage on your device — nothing is uploaded." },
            { question: "Can I use this for large files?", answer: "Monaco handles reasonably large files well, but very large files (tens of thousands of lines) may feel slower in the browser." },
        ],
        relatedHrefs: ["/json-formatter", "/draw", "/sql-visualization", "/code-video"],
    },

    "/draw": {
        toolName: "Quick Draw",
        pagePath: "/draw",
        what: "Quick Draw is a canvas-based sketching tool for quick diagrams, flowcharts, and whiteboards, rendered in a hand-drawn sketch style with shapes, connectors, and text you can style, move, and export as an image.",
        steps: [
            "Pick a tool (shape, connector, or text) from the toolbar.",
            "Draw on the canvas and connect shapes with edges.",
            "Adjust color and style from the style panel.",
            "Zoom and pan using the zoom controls to work on larger diagrams.",
            "Export your diagram as a PNG image when you're done.",
        ],
        errors: [
            { title: "Exported image looks cropped", description: "The export captures the current canvas viewport; zoom out or fit-to-view before exporting if elements are cut off." },
        ],
        faqs: [
            { question: "Is this the same as Excalidraw?", answer: "No — it's a custom canvas built with React Flow, styled with a hand-drawn look, not an Excalidraw embed." },
            { question: "Can I export my diagram?", answer: "Yes, as a PNG image." },
            { question: "Is my diagram saved anywhere?", answer: "Diagrams live in the canvas for your current session; export to PNG to keep a copy." },
        ],
        relatedHrefs: ["/editor", "/sql-visualization", "/code-video"],
    },

    "/sql-visualization": {
        toolName: "SQL Visualizer",
        pagePath: "/sql-visualization",
        what: "The SQL Visualizer turns CREATE TABLE statements into an ER diagram showing tables, columns, and foreign-key relationships, and turns SELECT queries into a readable step-by-step execution pipeline — useful for understanding schemas and queries you didn't write.",
        steps: [
            "Paste one or more CREATE TABLE statements into the ER tab to generate a relationship diagram.",
            "Switch to the Query tab and paste a SELECT statement to see its execution steps laid out visually.",
            "Use the Format tab to clean up and re-indent SQL you paste in.",
            "Pan and zoom the generated diagram to explore larger schemas.",
        ],
        errors: [
            { title: "No relationships shown between tables", description: "Foreign keys need to be declared explicitly (e.g. REFERENCES other_table(id)) in the CREATE TABLE statement for the parser to draw a connection." },
            { title: "Query fails to visualize", description: "The parser expects standard SQL syntax; database-specific extensions or syntax errors can prevent it from building the pipeline." },
        ],
        faqs: [
            { question: "What SQL dialect does it expect?", answer: "Standard SQL is best supported; some database-specific syntax may not parse correctly." },
            { question: "Does it run my SQL against a real database?", answer: "No, it only parses the SQL text to build a diagram — nothing is executed against any database." },
            { question: "Can I visualize a query without also defining its tables?", answer: "Yes, the Query tab visualizes SELECT statements independently of the ER diagram." },
        ],
        relatedHrefs: ["/editor", "/draw", "/code-video"],
    },

    "/code-video": {
        toolName: "Code Typing Video Generator",
        pagePath: "/code-video",
        what: "The Code Typing Video Generator turns a pasted code snippet into a typing-animation clip — a syntax-highlighted, macOS-style code window that types itself out with a realistic human rhythm. Pick a syntax theme, background, typing speed, resolution, and frame rate, scrub through the animation with playback controls, then export it as an MP4 (up to 4K at 120fps) or grab a PNG of the finished code block. Rendering happens with WebCodecs and canvas directly in your browser, so the code never leaves your machine.",
        steps: [
            "Paste your code into the source editor on the left and pick its language.",
            "Choose a syntax theme, background, window style, and typing speed from the settings panel.",
            "Pick an export resolution (up to 4K, landscape or vertical) and frame rate (up to 120fps).",
            "Use the play/pause button and scrubber under the preview to check the animation before exporting.",
            "Click Export Video to render and download an MP4 (or WebM, on browsers without WebCodecs), or Download PNG to save the fully-typed code block as an image.",
        ],
        errors: [
            { title: "Export video is grayed out", description: "It's disabled until the video font finishes loading — this only takes a moment on first load." },
            { title: "Export failed at 4K/120fps", description: "Some browsers can't hardware-encode that exact resolution/frame-rate combination. Try a lower frame rate (60fps) or resolution (1080p), or use an up-to-date Chrome/Edge build." },
            { title: "Video exported as WebM instead of MP4", description: "Your browser doesn't support the WebCodecs video encoder used for fast MP4 export, so it fell back to a real-time WebM recording — the output is still a valid, playable video." },
        ],
        faqs: [
            { question: "Does my code get uploaded anywhere to render the video?", answer: "No. Tokenizing, animating, and encoding all happen locally in your browser using Canvas and the WebCodecs API — nothing is sent to a server." },
            { question: "What's the maximum resolution and frame rate?", answer: "Up to 4K (3840×2160, or 2160×3840 vertical) at up to 120fps, limited by what your browser's video encoder supports at that combination." },
            { question: "Can I export a still image instead of a video?", answer: "Yes — Download PNG renders the fully-typed code block, auto-sized to fit every line, as a shareable image." },
            { question: "Which languages are supported for syntax highlighting?", answer: "JavaScript, TypeScript (including JSX/TSX), Python, Java, C, C++, C#, Go, Rust, Ruby, PHP, Swift, Kotlin, SQL, JSON, YAML, Bash, HTML, CSS, and Markdown." },
            { question: "Why does the typing look human instead of a robotic constant speed?", answer: "Each character's delay is randomized within a range around your chosen typing speed, with pauses after newlines and faster spacing on whitespace, so the animation reads like a real person typing." },
        ],
        relatedHrefs: ["/editor", "/draw", "/sql-visualization"],
    },

    "/uml": {
        toolName: "UML Diagram Editor",
        pagePath: "/uml",
        what: "The UML Diagram Editor turns plain-text diagram descriptions into UML diagrams as you type: class, sequence, activity, state and use case diagrams. It uses Mermaid syntax, so the same text works in GitHub, GitLab and many documentation tools, and the diagram is rendered in your browser without uploading anything. Diagrams-as-text are easy to review in pull requests and keep in version control next to the code they describe.",
        steps: [
            "Pick a starting point from Examples, or start typing your own diagram in the editor.",
            "The preview re-renders shortly after you stop typing.",
            "If the text has a mistake, the error message names the line, and the last working diagram stays visible.",
            "Download the result as an SVG for documents and wikis, or as a PNG for slides and chat.",
            "Use Copy to put the diagram source on your clipboard and paste it into a README or pull request.",
        ],
        errors: [
            { title: "Parse error on line N", description: "The line named in the message doesn't match the diagram's syntax, often a missing arrow, an unclosed bracket or brace, or a keyword written differently (for example sequenceDiagram is one word)." },
            { title: "No diagram type detected", description: "The first line must name the diagram type: classDiagram, sequenceDiagram, flowchart TD (activity), stateDiagram-v2 or usecase-beta." },
            { title: "Labels with special characters break the diagram", description: "Wrap labels that contain brackets, colons or quotes in double quotes, for example A[\"Total: $10 (incl. tax)\"]." },
        ],
        faqs: [
            { question: "Which UML diagrams are supported?", answer: "Class, sequence, activity (flowchart), state and use case diagrams. Use case diagrams use Mermaid's newer usecase-beta syntax, which may still change." },
            { question: "Is my diagram uploaded to a server?", answer: "No. Mermaid parses and renders the diagram in your browser, and the text is only kept in this browser tab's session storage." },
            { question: "Can I use the same text on GitHub?", answer: "Yes. GitHub, GitLab and many Markdown tools render Mermaid code blocks, so you can paste the source into a fenced block marked mermaid. Very new diagram types such as usecase-beta may need a recent Mermaid version on those sites." },
            { question: "Does it support PlantUML syntax?", answer: "No. PlantUML needs a server to render, while Mermaid runs entirely in the browser. Most PlantUML class and sequence diagrams translate to Mermaid with small syntax changes." },
            { question: "Can I export a high-resolution image?", answer: "SVG export is vector, so it stays sharp at any size. PNG export is rendered at twice the on-screen size." },
        ],
        relatedHrefs: ["/draw", "/sql-visualization", "/code-visualizer", "/editor"],
    },

    "/code-visualizer": {
        toolName: "Code Visualizer",
        pagePath: "/code-visualizer",
        what: "The Code Visualizer runs a short JavaScript or Python program one step at a time and draws what happens: the line being executed, the call stack with each frame's local variables, and the objects and arrays on the heap with arrows for references. It is built for understanding recursion, closures, and aliasing bugs, and for teaching how code actually executes. JavaScript runs in a sandboxed interpreter and Python runs on Pyodide (CPython compiled to WebAssembly), both inside your browser.",
        steps: [
            "Pick JavaScript or Python, then write code in the editor or load the sample program.",
            "The program is traced automatically shortly after you stop typing.",
            "Step forward and backward through execution, or drag the step slider to jump anywhere in the run.",
            "Watch the highlighted line, the call stack frames, and the heap diagram change at each step.",
            "Read printed output in the output panel; runtime errors are reported with their message below it.",
        ],
        errors: [
            { title: "Trace stopped early", description: "Tracing records at most 2,000 steps so infinite loops can't freeze the tab. Shrink the input (for example a smaller n for a recursive function) to see the whole run." },
            { title: "Python takes a few seconds the first time", description: "The Python runtime (Pyodide, several megabytes) downloads once and is then cached by the browser. Your code still runs locally; only the runtime is fetched." },
            { title: "Import or module not found", description: "Only the standard library is available. Third-party packages, network access, and file system access are not supported in the visualizer." },
        ],
        faqs: [
            { question: "Is my code sent to a server to run?", answer: "No. JavaScript is interpreted in the browser and Python runs on Pyodide, a WebAssembly build of CPython, in your browser tab." },
            { question: "Which languages are supported?", answer: "JavaScript and Python. Stick to standard-library code; DOM APIs, network calls and third-party packages aren't available while tracing." },
            { question: "How is this different from a normal debugger?", answer: "A debugger pauses a running program; the visualizer records every step first, so you can move backward as well as forward and see references between objects drawn as arrows." },
            { question: "Why is there a step limit?", answer: "Recording every step of a long-running program would use a lot of memory, so traces stop after 2,000 steps. That is enough for typical teaching examples and interview-style problems." },
        ],
        relatedHrefs: ["/editor", "/code-video", "/sql-visualization"],
    },

    "/video-editor": {
        toolName: "Video Editor",
        pagePath: "/video-editor",
        what: "The Video Editor trims a clip and applies simple corrections (brightness, contrast, saturation, grayscale, sepia, invert, rotation, and flips), then exports the result as a WebM video. The video is decoded, filtered on a canvas, and re-encoded with your browser's built-in MediaRecorder, so the file is never uploaded.",
        steps: [
            "Open a video file from your device.",
            "Set the trim start and end points on the timeline.",
            "Adjust color, rotation, flip, and volume; the preview updates live.",
            "Export the clip and wait while it records in real time.",
            "Download the finished WebM file.",
        ],
        errors: [
            { title: "Export button is unavailable", description: "Exporting needs MediaRecorder and canvas capture support. Current Chrome, Edge, and Firefox support both; some older or embedded browsers do not." },
            { title: "Export takes as long as the clip", description: "Encoding happens by playing the trimmed section in real time, so a 30-second clip takes about 30 seconds. Keep the tab in the foreground while it runs." },
            { title: "The video won't open", description: "The browser has to be able to play the file natively. If a codec isn't supported (some HEVC/H.265 or ProRes files), convert it to MP4 (H.264) or WebM first." },
        ],
        faqs: [
            { question: "Is my video uploaded?", answer: "No. Decoding, filtering, and encoding all happen in your browser tab; nothing leaves your device." },
            { question: "What format does it export?", answer: "WebM (VP9 or VP8 video with Opus audio, depending on what your browser supports). WebM plays in all modern browsers and in VLC." },
            { question: "Is there a file size limit?", answer: "There is no fixed limit, but the whole clip is processed in memory, so very long or very high-resolution videos may be slow on low-memory devices." },
            { question: "Can I add text, music, or join multiple clips?", answer: "Not currently. The editor handles one clip at a time with trimming, color adjustments, rotation, flips, and volume." },
        ],
        relatedHrefs: ["/image-editor", "/code-video", "/draw"],
    },

    "/image-editor": {
        toolName: "Image Editor",
        pagePath: "/image-editor",
        what: "The Image Editor crops, resizes, and rotates images and adjusts brightness, contrast, saturation, and blur, with grayscale, sepia, and invert filters. Edits are applied on an HTML canvas in your browser and exported as PNG or JPEG with an adjustable quality setting.",
        steps: [
            "Open an image from your device.",
            "Crop by dragging the crop box, or resize by entering new dimensions.",
            "Rotate or flip the image and adjust the color sliders.",
            "Choose PNG for lossless output or JPEG with a quality level for smaller files.",
            "Export and download the edited image.",
        ],
        errors: [
            { title: "Exported JPEG has a black background", description: "JPEG has no transparency, so transparent areas are flattened. Export as PNG to keep transparency." },
            { title: "The image won't open", description: "The file must be an image format your browser can display, such as PNG, JPEG, WebP, GIF, or AVIF. HEIC photos from iPhones may need converting first in some browsers." },
        ],
        faqs: [
            { question: "Are my images uploaded?", answer: "No. Every edit happens on a canvas in your browser and the export is generated locally." },
            { question: "Does exporting keep the photo's EXIF metadata?", answer: "No. Canvas exports contain only pixel data, so camera details and GPS location are removed, which is useful before sharing a photo publicly." },
            { question: "PNG or JPEG: which should I choose?", answer: "PNG is lossless and keeps transparency, which suits screenshots and graphics. JPEG produces much smaller files for photos; lower the quality setting to shrink them further." },
            { question: "Can I undo an edit?", answer: "Use Reset adjustments to clear the color sliders, or Reset all to return to the image as it was opened. The original file on your device is never modified." },
        ],
        relatedHrefs: ["/video-editor", "/draw", "/code-video"],
    },
    "/qr": {
        toolName: "QR Code Generator",
        pagePath: "/qr",
        what: "The QR Code Generator turns a link, plain text, an email address, a phone number or Wi-Fi login details into a QR code you can print or share. You pick the colors, see a live preview as you type, and download the code as a PNG (256 to 1024 pixels) or as a scalable SVG for print. The code is drawn in your browser, so the Wi-Fi password or link you enter is never sent anywhere.",
        steps: [
            "Choose what the code should hold: Text or URL, Email, Phone, or Wi-Fi.",
            "Fill in the fields. For Wi-Fi, enter the network name (SSID), the password and the security type.",
            "Pick a QR color and a background color. Keep strong contrast so phones can scan it.",
            "Choose the PNG output size, or use SVG if the code will be printed large.",
            "Download the code as PNG or SVG, or copy the QR content.",
        ],
        errors: [
            { title: "This QR generator supports up to 106 UTF-8 bytes", description: "The generator makes small codes with low error correction. Shorten the text, or use a shorter link. Non-English characters take 2 to 4 bytes each." },
            { title: "The code does not scan", description: "Light QR colors on a light background confuse scanners. Use a dark color on a light background and leave space around the code." },
        ],
        faqs: [
            { question: "Do these QR codes expire?", answer: "No. The data is stored in the code itself, not on a server, so the code works for as long as the link or text inside it is valid." },
            { question: "Can I make a QR code for my Wi-Fi network?", answer: "Yes. Choose Wi-Fi and enter the SSID, password and security type. Phones that scan it offer to join the network. The password stays in your browser." },
            { question: "PNG or SVG: which should I download?", answer: "PNG is easiest for documents, chats and websites. SVG is a vector file that stays sharp at any size, so use it for posters and print." },
            { question: "Why is there a length limit?", answer: "This tool builds small QR codes with low error correction, which hold up to 106 bytes. That covers most links and Wi-Fi details, and small codes scan quickly." },
        ],
        relatedHrefs: ["/crypto", "/password", "/url-encoder", "/image-editor"],
    },

    "/api-client": {
        toolName: "API Client",
        pagePath: "/api-client",
        privacy: "Requests go straight from your browser to the API you call. Web Utils does not proxy, log or store them. Your request history is kept only in this browser's local storage.",
        what: "The API Client is a lightweight Postman-style tool for testing HTTP APIs from the browser. Send GET, POST, PUT, PATCH, DELETE, HEAD and OPTIONS requests with query parameters, headers and a JSON or plain-text body, then inspect the status, headers and response body. It can also copy any request as a cURL command.",
        steps: [
            "Pick the HTTP method and enter the request URL.",
            "Add query parameters and headers in the Params and Headers tabs.",
            "For POST, PUT or PATCH, choose JSON or Plain text in the Body tab and enter the payload.",
            "Press Send, or Ctrl+Enter, and read the status, response headers and body.",
            "Copy the request as cURL to run it in a terminal, or reopen it later from the history list.",
        ],
        errors: [
            { title: "The request failed before a response arrived", description: "Usually the server does not allow cross-origin (CORS) requests from a browser, or it is unreachable. The same request can still work from cURL, which does not enforce CORS. Copy it as cURL to check." },
            { title: "Mixed content blocked", description: "An https page cannot call a plain http API. Use the https URL of the API, or test it with the copied cURL command." },
        ],
        faqs: [
            { question: "Do my requests go through a Web Utils server?", answer: "No. The browser sends them directly to the URL you enter. That is also why some APIs fail here: they do not send the CORS headers browsers require." },
            { question: "Where is my request history stored?", answer: "In your browser's local storage on this device. Use Clear history to remove it." },
            { question: "Can I export a request to use elsewhere?", answer: "Yes. Copy it as a cURL command and paste it into a terminal, a script or another API tool." },
            { question: "Is it safe to use API keys here?", answer: "Keys are sent only to the API you call and kept only in this browser's history. Avoid production secrets on a shared computer, and clear the history when you are done." },
        ],
        relatedHrefs: ["/json-formatter", "/url-encoder", "/base64", "/signature"],
    },

    "/signature": {
        toolName: "Digital Signature Tool",
        pagePath: "/signature",
        what: "The Digital Signature Tool creates a key pair, signs text or a file, and verifies signatures with the Web Crypto API built into your browser. It supports ECDSA P-256 with SHA-256, ECDSA P-384 with SHA-384, Ed25519 and RSA-PSS 2048 with SHA-256. Use it to learn how signatures work, test signature code, or check that a message or file has not been changed.",
        steps: [
            "Choose an algorithm and click Generate new key pair, or paste an existing private key in PEM format.",
            "Enter the text to sign, or choose a file. Files are read in this tab and never uploaded.",
            "Sign it and copy the base64 signature.",
            "To verify, paste the public key, the same text or file, and the signature, then run Verify.",
            "Copy or download the keys if you want to reuse them.",
        ],
        errors: [
            { title: "Generate a key pair or paste a private key first", description: "Signing needs a private key. Generate one, or paste a PEM private key that matches the selected algorithm." },
            { title: "The signature is not valid base64", description: "The pasted signature has characters outside base64, often from a line break or a URL-safe encoding. Paste it exactly as produced." },
            { title: "Verification fails for data you just signed", description: "One changed character, a trailing newline or a different algorithm makes the check fail. Use the same algorithm and the exact same input." },
        ],
        faqs: [
            { question: "Are my private keys sent anywhere?", answer: "No. Keys are generated and used by your browser's Web Crypto API and stay on this page. Copy them somewhere safe if you need them later." },
            { question: "Which algorithm should I pick?", answer: "Ed25519 gives short keys and fast signatures. ECDSA P-256 is the most widely supported. RSA-PSS suits systems that require RSA." },
            { question: "What does a valid result prove?", answer: "That this exact data was signed by whoever holds the private key matching the public key. It does not prove who that person is; that needs a certificate or another trusted way to share the public key." },
        ],
        relatedHrefs: ["/hash-generator", "/crypto", "/password", "/base64"],
    },

    "/ai-image-checker": {
        toolName: "AI Image Checker",
        pagePath: "/ai-image-checker",
        what: "The AI Image Checker reads the labels that AI generators and editing apps write into image files. It looks for C2PA Content Credentials, the IPTC digital source type in XMP (which marks media created by a generative AI model), generator settings stored in PNG text chunks, and generator names such as DALL·E, Midjourney or Stable Diffusion in EXIF. It does not analyse the pixels, so it shows what a file says about itself.",
        steps: [
            "Drop a PNG, JPEG or WebP image, paste it, or click to choose one.",
            "Read the result: each marker found, where it was found, and what it means.",
            "Look at the raw metadata text to see exactly what the verdict is based on.",
            "If a C2PA manifest is found, open the file in a Content Credentials verifier for the signed edit history.",
        ],
        errors: [
            { title: "No markers found", description: "Screenshots, re-saving and most social networks strip metadata, so a missing marker does not prove the image is real. It only means the file carries no label." },
            { title: "The file is not read", description: "Only PNG, JPEG and WebP are supported. Convert other formats first, keeping the metadata." },
        ],
        faqs: [
            { question: "Can this prove an image was made by AI?", answer: "No tool can prove it from metadata alone. A marker shows the file says it came from a generator. The lack of one is not evidence either way." },
            { question: "Does it detect invisible watermarks like SynthID?", answer: "No. Watermarks hidden in the pixels need the vendor's own detector and cannot be read in a browser." },
            { question: "Is my image uploaded?", answer: "No. The file is read in your browser tab." },
            { question: "What is C2PA?", answer: "C2PA (Content Credentials) is an open standard for signed provenance data. Cameras, Adobe tools and some AI generators attach it to record how an image was made and edited." },
        ],
        relatedHrefs: ["/image-editor", "/signature", "/hash-generator"],
    },

    "/system-design": {
        toolName: "System Design Diagram Tool",
        pagePath: "/system-design",
        what: "The System Design Diagram Tool helps you sketch software architecture: clients, DNS, CDNs, load balancers, API gateways, services, workers, databases, caches, queues, event streams and more. Start from a template (three-tier web app, URL shortener, chat or media upload pipeline) or a blank canvas, connect the boxes, and export the result as SVG for docs or JSON to edit later. It is handy for interview practice and design reviews.",
        steps: [
            "Pick a template or start from a blank canvas.",
            "Drag components from the palette onto the canvas.",
            "Drag between the edges of two boxes to connect them. Select a box or a connection and press Delete to remove it.",
            "Your diagram is saved in this browser automatically, so you can come back to it.",
            "Export SVG for documents and slides, or Save JSON to keep an editable copy you can open again.",
        ],
        errors: [
            { title: "A diagram needs \"nodes\" and \"edges\" arrays", description: "The JSON file you opened was not saved by this tool, or was edited by hand. Open a file created with Save JSON." },
            { title: "My diagram is gone on another device", description: "Autosave uses this browser's local storage. Save JSON to move a diagram between devices or browsers." },
        ],
        faqs: [
            { question: "Is this good for system design interview practice?", answer: "Yes. The palette covers the building blocks interviews expect, and the templates show common patterns such as a URL shortener and a chat service." },
            { question: "Can I put the diagram in a document?", answer: "Export SVG. It stays sharp at any size and works in Google Docs, Notion, Confluence and slide decks." },
            { question: "Is my diagram stored online?", answer: "No. It is kept in this browser's local storage, plus any JSON or SVG files you download." },
        ],
        relatedHrefs: ["/draw", "/uml", "/code-visualizer"],
    },

    "/circuit": {
        toolName: "Circuit Simulator",
        pagePath: "/circuit",
        what: "The Circuit Simulator lets you build and run electronic circuits in the browser. The analog mode has batteries, AC sources, resistors, capacitors, inductors, diodes, LEDs, NPN and PNP transistors, potentiometers, bulbs, motors, buzzers and fuses, plus voltmeters, ammeters and an oscilloscope. The logic mode has gates, flip-flops, clocks and a timing diagram. Ready-made examples, from an LED with a resistor to a 4-bit counter with a 7-segment display, help students see how circuits behave.",
        steps: [
            "Choose the analog or logic simulator.",
            "Start from an example circuit, or drag parts onto the canvas.",
            "Wire the parts by dragging between their terminals.",
            "Select a part to change its values, such as resistance or capacitance.",
            "Run the simulation and watch the meters, the oscilloscope or the timing diagram.",
        ],
        errors: [
            { title: "Nothing happens when the circuit runs", description: "Analog circuits need a closed loop back to the source. Check that every wire ends on a terminal and the loop is complete." },
        ],
        faqs: [
            { question: "Is this suitable for learning electronics?", answer: "Yes. The examples cover series and parallel bulbs, RC charging, rectifiers, transistors, adders and counters, and you can change values and watch the effect." },
            { question: "Can it simulate digital logic?", answer: "Yes. The logic mode has gates, D and JK flip-flops, clocks and outputs, with a timing diagram of the signals." },
            { question: "Do I need to install anything?", answer: "No. The simulator runs in the browser tab." },
        ],
        relatedHrefs: ["/code-visualizer", "/draw", "/system-design"],
    },

    "/merge-pdf": {
        toolName: "Merge PDF",
        pagePath: "/merge-pdf",
        what: "Merge PDF combines several PDF files into one document, keeping every page as it is. Pages are copied in the order the files are listed, so a report, its appendix and a signed form can become a single file to send or print. The PDFs are processed with pdf-lib in your browser, so confidential contracts or statements never leave your device.",
        steps: [
            "Drop your PDF files on the page or click Choose file. Select several at once.",
            "Check the list: files are merged top to bottom in that order.",
            "Click Merge.",
            "Save the downloaded merged.pdf.",
        ],
        errors: [
            { title: "The document is encrypted", description: "Password-protected PDFs cannot be read without the password. Open the file in a PDF reader, remove the password, save a copy, then merge that copy." },
            { title: "Failed to parse PDF", description: "The file is damaged or is not really a PDF (for example a renamed image). Re-export it from the original app and try again." },
        ],
        faqs: [
            { question: "Is it safe to merge confidential PDFs here?", answer: "Yes. The files are read and combined inside your browser tab. Nothing is uploaded to a server." },
            { question: "Is there a limit on files or size?", answer: "There is no fixed limit. Everything is held in memory, so very large files can be slow on phones or low-memory computers." },
            { question: "How do I change the order?", answer: "Files are merged in the order you select them. To change it, select them again in the order you want." },
            { question: "Does merging reduce quality?", answer: "No. Pages are copied as they are, including text, images and vector graphics." },
        ],
        relatedHrefs: ["/split-pdf", "/rotate-pdf", "/images-to-pdf", "/zip-maker"],
    },

    "/split-pdf": {
        toolName: "Split PDF",
        pagePath: "/split-pdf",
        what: "Split PDF saves every page of a PDF as its own file and packs them into one zip download. It is the quickest way to pull single pages out of a scanned bundle or a long statement. The PDF is split with pdf-lib inside your browser, so the document is never uploaded.",
        steps: [
            "Drop a PDF on the page or click Choose file.",
            "Click Split.",
            "Save the downloaded pages.zip.",
            "Unzip it: pages are named page-1.pdf, page-2.pdf and so on.",
        ],
        errors: [
            { title: "This PDF has no pages", description: "The file is empty or damaged. Re-export it from the original app." },
            { title: "The document is encrypted", description: "Remove the password in a PDF reader first, save a copy, and split that copy." },
        ],
        faqs: [
            { question: "Can I extract only some pages?", answer: "This tool splits every page. Keep the pages you need from the zip, then use Merge PDF to combine them back into one file." },
            { question: "Are my files uploaded?", answer: "No. Splitting happens in your browser and the zip is created on your device." },
            { question: "Does splitting change the pages?", answer: "No. Each page is copied unchanged into its own PDF." },
        ],
        relatedHrefs: ["/merge-pdf", "/rotate-pdf", "/zip-extractor", "/pdf-page-counter"],
    },

    "/rotate-pdf": {
        toolName: "Rotate PDF",
        pagePath: "/rotate-pdf",
        what: "Rotate PDF turns every page of a PDF by 90, 180 or 270 degrees and saves a new copy. Use it to fix scans that came out sideways or upside down. The rotation is added to each page's existing rotation, and the PDF is processed in your browser without uploading it.",
        steps: [
            "Drop a PDF on the page or click Choose file.",
            "Choose the rotation: 90°, 180° or 270°.",
            "Click Rotate.",
            "Save the downloaded rotated.pdf.",
        ],
        errors: [
            { title: "The document is encrypted", description: "Remove the password in a PDF reader, save a copy, then rotate that copy." },
            { title: "Only some pages were sideways", description: "This tool rotates every page. Split the PDF, rotate the pages that need it, then merge them back." },
        ],
        faqs: [
            { question: "Does rotating reduce quality?", answer: "No. The page content is untouched; only each page's rotation setting changes." },
            { question: "Which way is 90 degrees?", answer: "Clockwise. Use 270° to turn pages counterclockwise." },
            { question: "Is the PDF uploaded?", answer: "No. It is read and saved in your browser tab." },
        ],
        relatedHrefs: ["/merge-pdf", "/split-pdf", "/images-to-pdf"],
    },

    "/images-to-pdf": {
        toolName: "Images to PDF",
        pagePath: "/images-to-pdf",
        what: "Images to PDF puts JPG and PNG images into one PDF, one image per page, with each page sized to its image. It is a quick way to turn phone photos of receipts, IDs or handwritten notes into a single document. The PDF is built in your browser, so your photos are never uploaded.",
        steps: [
            "Drop JPG or PNG images on the page or click Choose file. Select several at once.",
            "Check the order: each image becomes a page, top to bottom.",
            "Click Run.",
            "Save the downloaded images.pdf.",
        ],
        errors: [
            { title: "The image cannot be embedded", description: "Only JPG and PNG are supported. Convert HEIC, WebP or GIF images to JPG or PNG first." },
            { title: "The PDF is very large", description: "Pages keep the full image resolution. Resize large photos before converting to get a smaller PDF." },
        ],
        faqs: [
            { question: "What image formats work?", answer: "JPG/JPEG and PNG." },
            { question: "What page size is used?", answer: "Each page matches its image's dimensions, so nothing is cropped or stretched." },
            { question: "Are my photos uploaded?", answer: "No. The PDF is created in your browser tab." },
        ],
        relatedHrefs: ["/merge-pdf", "/rotate-pdf", "/image-editor"],
    },

    "/word-counter": {
        toolName: "Word Counter",
        pagePath: "/word-counter",
        what: "Word Counter counts words, characters (with and without spaces), lines, sentences and paragraphs as you type, and estimates reading time at about 238 words per minute. It helps with essays, articles, SEO titles and descriptions, and social posts that have length limits. Text is counted in your browser and is never sent anywhere.",
        steps: [
            "Type or paste your text into the box.",
            "Read the counts below it; they update as you type.",
            "Edit until you hit the word or character limit you need.",
        ],
        errors: [
            { title: "Sentence count looks too low", description: "A sentence is counted when it ends with ., ! or ?. Headings and bullet points without end punctuation are not counted as sentences." },
            { title: "Character count differs from another tool", description: "Characters are counted as Unicode code points, so most emoji and accented letters count as one. Some tools count UTF-16 units instead, which counts many emoji as two." },
        ],
        faqs: [
            { question: "How is a word counted?", answer: "Any run of characters between spaces or line breaks counts as one word, so hyphenated words and URLs count as one." },
            { question: "How is reading time calculated?", answer: "Word count divided by 238, a common average adult reading speed, rounded to whole minutes." },
            { question: "Is my text stored or uploaded?", answer: "No. Counting happens in your browser and nothing is saved." },
        ],
        relatedHrefs: ["/case-converter", "/markdown-preview", "/extract-emails"],
    },

    "/case-converter": {
        toolName: "Case Converter",
        pagePath: "/case-converter",
        what: "Case Converter changes text between UPPER CASE, lower case, Title Case, Sentence case, camelCase, PascalCase, snake_case, kebab-case and CONSTANT_CASE. Writers use it to fix headings, and developers use it to rename variables, keys and file names between naming conventions. Conversion happens in your browser.",
        steps: [
            "Paste your text into the input box.",
            "Choose the target case from the list.",
            "Copy the converted text from the result box.",
        ],
        errors: [
            { title: "camelCase merges words I wanted apart", description: "Code cases join words and drop spaces and punctuation by design. Use Title or Sentence case for normal text." },
        ],
        faqs: [
            { question: "What is the difference between camelCase and PascalCase?", answer: "camelCase starts with a lowercase letter (userName); PascalCase capitalises the first word too (UserName)." },
            { question: "When should I use snake_case or kebab-case?", answer: "snake_case is common for Python variables and database columns; kebab-case for URLs, CSS classes and file names. CONSTANT_CASE is used for constants and environment variables." },
            { question: "Is my text uploaded?", answer: "No. It is converted in your browser tab." },
        ],
        relatedHrefs: ["/word-counter", "/url-encoder", "/base64"],
    },

    "/base64": {
        toolName: "Base64 Encoder and Decoder",
        pagePath: "/base64",
        what: "This tool encodes text to Base64 and decodes Base64 back to text, with full UTF-8 support so accented letters, non-Latin scripts and emoji survive the round trip. Decoding also accepts the URL-safe alphabet (- and _) and missing = padding, as used in JWTs and data URLs. Everything runs in your browser.",
        steps: [
            "Paste the text or the Base64 string into the input box.",
            "Choose Encode or Decode.",
            "Click Convert.",
            "Copy the result from the output box.",
        ],
        errors: [
            { title: "That is not valid base64", description: "The input has characters outside the Base64 alphabet, such as spaces in the middle or stray quotes. Paste only the encoded value." },
            { title: "Decoded text looks garbled", description: "The data is binary (an image, a zip or encrypted bytes), not text. It decoded correctly but cannot be shown as readable text." },
        ],
        faqs: [
            { question: "Is Base64 encryption?", answer: "No. Base64 is an encoding that anyone can reverse. Never use it to hide passwords or secrets." },
            { question: "Does it support URL-safe Base64?", answer: "Yes for decoding: - and _ are read as + and /, and missing padding is added. Encoding produces standard Base64." },
            { question: "Why is the encoded text longer?", answer: "Base64 turns every 3 bytes into 4 characters, so output is about a third larger than the input." },
        ],
        relatedHrefs: ["/url-encoder", "/hash-generator", "/html-entity-encoder", "/json-formatter"],
    },

    "/hash-generator": {
        toolName: "Hash Generator",
        pagePath: "/hash-generator",
        what: "The Hash Generator computes SHA-1, SHA-256, SHA-384 and SHA-512 hashes of text with the Web Crypto API built into your browser, shown as a lowercase hexadecimal string. Use it to check a checksum, compare two pieces of text, or create a test value for code. The text is UTF-8 encoded and never leaves your device.",
        steps: [
            "Paste or type the text to hash.",
            "Choose the algorithm: SHA-1, SHA-256 (default), SHA-384 or SHA-512.",
            "Click Hash.",
            "Copy the hexadecimal hash from the result box.",
        ],
        errors: [
            { title: "The hash does not match another tool", description: "Any difference in the input changes the hash completely, including a trailing newline or space, Windows line endings, or a different text encoding. Check that the input is byte-for-byte identical." },
        ],
        faqs: [
            { question: "Which algorithm should I use?", answer: "SHA-256 for almost everything. SHA-1 is broken for security uses and is only here for legacy checksums." },
            { question: "Can I hash a file?", answer: "This tool hashes text. To verify a download, use your operating system's command, for example sha256sum on Linux or Get-FileHash in PowerShell." },
            { question: "Can I hash passwords with SHA-256?", answer: "Not for storage. Passwords need a slow, salted algorithm such as bcrypt, scrypt or Argon2. Plain SHA hashes are too fast to resist guessing." },
            { question: "Is MD5 supported?", answer: "No. MD5 is not in the browser's Web Crypto API and is unsafe for security. Use SHA-256." },
        ],
        relatedHrefs: ["/base64", "/signature", "/password", "/crypto"],
    },

    "/url-encoder": {
        toolName: "URL Encoder and Decoder",
        pagePath: "/url-encoder",
        what: "The URL Encoder percent-encodes text so it is safe to use in a URL query string or path segment, and decodes percent-encoded text back to readable form. Encoding uses encodeURIComponent, so spaces, &, =, ?, / and non-ASCII characters are escaped, which is what you want for query parameter values. It runs in your browser.",
        steps: [
            "Paste the text or the encoded URL into the input box.",
            "Click Encode to percent-encode it, or Decode to turn %XX sequences back into characters.",
            "Copy the result.",
        ],
        errors: [
            { title: "That is not a valid encoded URL", description: "A % sign is not followed by two hex digits, or the escapes form invalid UTF-8. Fix or remove the broken % sequence and decode again." },
            { title: "The whole URL got encoded", description: "Encode only the values you put into a URL, not the full address, or its :// and / characters will be escaped too." },
        ],
        faqs: [
            { question: "What is URL encoding?", answer: "Replacing characters that are not allowed or have special meaning in URLs with % followed by their byte value in hex. For example, a space becomes %20." },
            { question: "Why does a space become %20 and not +?", answer: "%20 is the standard encoding everywhere in a URL. + means a space only in HTML form data." },
            { question: "Is my text sent anywhere?", answer: "No. Encoding and decoding happen in your browser tab." },
        ],
        relatedHrefs: ["/base64", "/html-entity-encoder", "/api-client", "/qr"],
    },

    "/zip-extractor": {
        toolName: "ZIP Extractor",
        pagePath: "/zip-extractor",
        what: "The ZIP Extractor opens a .zip archive in your browser and downloads each file inside it. It is handy on a computer where you cannot install software, or for a quick look at an archive. The archive is unpacked with fflate on your device and is never uploaded.",
        steps: [
            "Drop a .zip file on the page or click Choose file.",
            "Click Extract.",
            "Allow multiple downloads if your browser asks; each file in the archive downloads separately.",
        ],
        errors: [
            { title: "The browser blocks some downloads", description: "Browsers ask before a page downloads many files at once. Allow multiple downloads for this site and try again." },
            { title: "The archive cannot be read", description: "Password-protected zips and other formats such as RAR or 7z are not supported." },
        ],
        faqs: [
            { question: "Are my files uploaded?", answer: "No. The zip is unpacked in your browser tab." },
            { question: "Can I create a zip too?", answer: "Yes, with the ZIP Maker tool." },
        ],
        relatedHrefs: ["/zip-maker", "/split-pdf", "/merge-pdf"],
    },

    "/bold-text-generator": {
        toolName: "Bold Text Generator",
        pagePath: "/bold-text-generator",
        what: "The Bold Text Generator turns ordinary letters and numbers into Unicode Mathematical Bold characters, in a serif (𝐀𝐛𝐜) or sans-serif (𝗔𝗯𝗰) style. Because the result is made of real Unicode characters rather than formatting, it stays bold when you paste it into places that don't support styling, such as social media bios, posts, comments and usernames. Letters A–Z, a–z and digits 0–9 are converted; punctuation, spaces, emoji and accented letters are kept exactly as typed.",
        steps: [
            "Type or paste your text into the Text box.",
            "Choose Bold serif or Bold sans serif in the Style menu.",
            "Read the converted result in the Bold text box as you type.",
            "Press Copy and paste the bold text wherever you need it.",
            "Press Clear to start again with new text.",
        ],
        errors: [
            { title: "Some characters are not bold", description: "Only the 26 basic Latin letters and the digits 0–9 have bold Unicode equivalents. Accented letters (é, ñ), other alphabets, punctuation and emoji are left unchanged on purpose." },
            { title: "Could not copy", description: "Some browsers block clipboard access in private windows or on insecure pages. Select the text in the Bold text box and copy it with Ctrl+C or Cmd+C instead." },
        ],
        faqs: [
            { question: "Will the bold text work on Instagram, X or LinkedIn?", answer: "Usually, yes. The characters are standard Unicode, so any app that displays Unicode shows them. A few fonts lack these symbols and show empty boxes instead." },
            { question: "Is Unicode bold text accessible?", answer: "Not always. Screen readers may read each character by its Unicode name or skip it, so avoid using it for important information or whole paragraphs." },
            { question: "Can search engines read the bold text?", answer: "Search engines treat these as different characters from normal letters, so a word written in Unicode bold may not match searches for that word. Keep key words in plain text." },
            { question: "Is my text sent anywhere?", answer: "No. The conversion is a simple character mapping that runs in your browser; nothing is uploaded." },
        ],
        relatedHrefs: ["/cursive-text-generator", "/bubble-text-generator", "/case-converter", "/word-counter"],
    },

    "/cursive-text-generator": {
        toolName: "Cursive Text Generator",
        pagePath: "/cursive-text-generator",
        what: "The Cursive Text Generator converts plain text into Unicode script and calligraphy-style characters: Mathematical Script (𝒜𝒷𝒸), Bold Script (𝓐𝓫𝓬), Italic Serif, Bold Italic and Gothic Fraktur. Each style is a set of real Unicode characters, so the result keeps its look when pasted into bios, captions, messages and usernames that don't allow formatting. You can compare every style at once, change the letter case and turn digits bold.",
        steps: [
            "Type or paste your text into the input box.",
            "Pick a style, or scan the live comparison to see your text in every style at once.",
            "Optionally change the case (keep as typed, Title Case, lower case or UPPER CASE) and choose whether digits turn bold.",
            "Copy the style you like with one click.",
            "Download the result as a .txt file if you want to keep it.",
        ],
        errors: [
            { title: "Some letters look plain", description: "Not every character has a script version. Punctuation, emoji, accented letters and other alphabets are kept unchanged." },
            { title: "Boxes or question marks after pasting", description: "The app or font you pasted into doesn't include these Unicode symbols. Try a different style; Bold Script and Bold Italic are the most widely supported." },
        ],
        faqs: [
            { question: "Is this a real cursive font?", answer: "No. It swaps each letter for a look-alike Unicode character, which is why it works in places where you can't choose a font." },
            { question: "Can screen readers read cursive Unicode text?", answer: "Often not well. Some read the characters one by one by their Unicode names, so keep important text in plain letters." },
            { question: "Which style works on the most platforms?", answer: "Bold Script and Bold Italic display on most modern phones and browsers. Gothic Fraktur is the most likely to show as boxes on older devices." },
            { question: "Does my text leave my device?", answer: "No. All conversion happens in your browser tab." },
        ],
        relatedHrefs: ["/bold-text-generator", "/bubble-text-generator", "/case-converter"],
    },

    "/robots-txt-generator": {
        toolName: "Robots.txt Generator",
        pagePath: "/robots-txt-generator",
        what: "The Robots.txt Generator builds a valid robots.txt file that tells search engine crawlers which parts of your site they may visit. You set a user agent (* for all crawlers, or a name such as Googlebot), list the paths to allow and disallow, and optionally add your sitemap URL. The tool checks every line as you type, so the file you copy or download follows the robots.txt standard (RFC 9309).",
        steps: [
            "Enter the crawler in User agent: * for every crawler, or a name like Googlebot.",
            "Add the paths to allow and to disallow, one per line, each starting with /.",
            "Optionally enter the full URL of your XML sitemap.",
            "Check the generated file in the robots.txt box.",
            "Copy it, or download robots.txt and upload it to the root of your site (https://example.com/robots.txt).",
        ],
        errors: [
            { title: "Paths must start with / and contain no spaces or #", description: "Each Allow or Disallow line must be a path on your site, such as /private or /*.pdf$. Remove the domain, spaces and anything after #." },
            { title: "Enter an absolute HTTP or HTTPS sitemap URL", description: "The sitemap line needs a complete address such as https://example.com/sitemap.xml, without a username, password or #fragment." },
            { title: "Enter * or a crawler name", description: "The user agent may only contain letters, numbers, hyphens and underscores, or be a single *." },
        ],
        faqs: [
            { question: "What happens if I leave every path empty?", answer: "The file contains an empty Disallow: line, which allows crawlers to visit the whole site." },
            { question: "Does robots.txt keep a page out of Google?", answer: "No. It stops crawling, not indexing; a blocked page can still be listed if other sites link to it. Use a noindex meta tag on a crawlable page to keep it out of search results." },
            { question: "Can I use wildcards?", answer: "Yes. * matches any sequence of characters and $ marks the end of a URL, for example Disallow: /*.pdf$. Major search engines support both." },
            { question: "Where do I put the file?", answer: "At the root of your domain, so it loads at https://your-site.com/robots.txt. Crawlers don't look for it in subfolders." },
        ],
        relatedHrefs: ["/gitignore-generator", "/html-validator", "/url-encoder"],
    },

    "/ascii-table": {
        toolName: "ASCII Table",
        pagePath: "/ascii-table",
        what: "The ASCII Table lists all 128 standard 7-bit ASCII characters (codes 0–127) with their decimal, hexadecimal, octal and binary values, C and JavaScript escape sequences and HTML entities. You can filter by category (control characters, digits, letters, punctuation) and look up any entry by the character itself, by its code in any base (65, 0x41, 0b01000001, 0o101) or by a control mnemonic such as LF, NUL or ESC.",
        steps: [
            "Browse the full table, or pick a category to narrow it down.",
            "Type a character, a code (65, 0x41, 0b01000001 or 0o101) or a mnemonic (LF, ESC) to look it up.",
            "Read every representation of the character in its row.",
            "Copy the table as TSV for a spreadsheet, or download it as CSV.",
        ],
        errors: [
            { title: "Code out of range", description: "ASCII only covers codes 0–127. Values above 127 belong to extended or Unicode character sets, which this table doesn't include." },
            { title: "Nothing matches", description: "Check the prefix of the number: 0x for hexadecimal, 0b for binary and 0o for octal. A plain number is read as decimal." },
        ],
        faqs: [
            { question: "What is the difference between ASCII and Unicode?", answer: "ASCII defines 128 characters. Unicode includes all of them with the same codes and adds over a hundred thousand more, so every ASCII character is also a Unicode character." },
            { question: "What are control characters?", answer: "Codes 0–31 and 127 are non-printing control codes, such as LF (line feed, 10), CR (carriage return, 13) and ESC (escape, 27). They are shown with their mnemonics." },
            { question: "Is extended ASCII (128–255) included?", answer: "No. Codes 128–255 differ between code pages, so the table sticks to the 7-bit standard." },
            { question: "Does the lookup work offline?", answer: "Yes. The table is built into the page, so nothing is fetched or uploaded." },
        ],
        relatedHrefs: ["/html-entity-encoder", "/url-encoder", "/base64", "/hash-generator"],
    },

    "/gitignore-generator": {
        toolName: "Gitignore Generator",
        pagePath: "/gitignore-generator",
        what: "The Gitignore Generator builds a .gitignore file for your project by combining 24 built-in templates, including Node.js, Python, Java, Go, Rust, Next.js, Docker, VS Code, macOS, Windows and Linux, with your own rules. Duplicate patterns are removed automatically, each template gets its own section header, and you can sort the rules alphabetically before copying or downloading the file.",
        steps: [
            "Select the templates for your languages, frameworks, editors and operating systems.",
            "Add any custom patterns, one per line.",
            "Choose whether to keep section headers and sort the rules.",
            "Review the combined .gitignore in the preview.",
            "Copy it, or download .gitignore and save it in the root of your repository.",
        ],
        errors: [
            { title: "Files are still tracked after adding them to .gitignore", description: ".gitignore only affects untracked files. Stop tracking a committed file with git rm --cached <file>, then commit." },
            { title: "The downloaded file is named gitignore", description: "Some browsers strip the leading dot. Rename the file to .gitignore before committing it." },
        ],
        faqs: [
            { question: "Can I combine several templates?", answer: "Yes. Pick as many as you need; patterns that appear in more than one template are kept only once." },
            { question: "Does a pattern ending in / match files?", answer: "No. A trailing slash matches only directories, so build/ ignores the build folder but not a file named build." },
            { question: "How do I make an exception to a rule?", answer: "Add a line starting with !, for example !.env.example after .env*, to keep that file tracked." },
            { question: "Is my project information uploaded?", answer: "No. The templates are bundled with the page and the file is assembled in your browser." },
        ],
        relatedHrefs: ["/git-command-reference", "/robots-txt-generator", "/json-formatter"],
    },

    "/html-entity-encoder": {
        toolName: "HTML Entity Encoder",
        pagePath: "/html-entity-encoder",
        what: "The HTML Entity Encoder converts special characters into HTML entities so text displays correctly and safely inside HTML. It can output named entities (&amp;, &copy;), decimal (&#38;) or hexadecimal (&#x26;) references, and handles quotes and Unicode symbols, including emoji made of surrogate pairs. Scope options let you encode only the HTML special characters, only non-ASCII characters or everything, and existing entities can be left untouched.",
        steps: [
            "Paste the text or HTML snippet you want to encode.",
            "Choose the entity format: named, decimal or hexadecimal.",
            "Choose the scope: HTML special characters, non-ASCII characters, or all characters.",
            "Decide whether quotes are encoded and whether existing entities are preserved.",
            "Copy the encoded result.",
        ],
        errors: [
            { title: "Entities are encoded twice (&amp;amp;)", description: "The input already contained entities. Turn on preserving existing entities so &amp; and &#169; are kept as they are." },
            { title: "No named entity for a character", description: "Many Unicode symbols have no named entity. The encoder falls back to a numeric reference, which every browser understands." },
        ],
        faqs: [
            { question: "Which characters must be encoded in HTML?", answer: "& and < always in text; > is recommended; and \" or ' inside attribute values that use the same quote. Encoding them prevents the browser from reading text as markup." },
            { question: "Does encoding entities prevent XSS?", answer: "Encoding output for the right context is one important defence, but secure apps also need context-aware escaping in attributes, URLs and scripts, plus a Content Security Policy." },
            { question: "Named, decimal or hexadecimal: which should I use?", answer: "All three display the same. Named entities are easiest to read; numeric references work for every character." },
            { question: "Is my text uploaded?", answer: "No. Encoding happens in your browser tab." },
        ],
        relatedHrefs: ["/url-encoder", "/base64", "/html-formatter", "/ascii-table"],
    },

    "/code-to-image": {
        toolName: "Code To Image",
        pagePath: "/code-to-image",
        what: "Code To Image turns source code into a polished, syntax-highlighted image for slides, documentation and social posts. It detects the language automatically, offers 8 colour themes, gradient or transparent backdrops, macOS, minimal or frameless window styles, line numbers and highlighted lines, and exports PNG, SVG, WebP or JPEG at 1×, 2× or 3× scale.",
        steps: [
            "Paste your code into the editor; the language is detected automatically, or choose it yourself.",
            "Pick a theme, backdrop and window style.",
            "Turn on line numbers and list any lines to highlight, such as 3-5,8.",
            "Choose the export format and scale.",
            "Download the image, or copy it straight to the clipboard.",
        ],
        errors: [
            { title: "Code exceeds the character limit", description: "Very long snippets make large, slow images. Trim the code to the part you want to show." },
            { title: "Copy image is not available", description: "Copying images needs clipboard support that some browsers lack. Download the PNG instead." },
        ],
        faqs: [
            { question: "Which format should I choose?", answer: "PNG for crisp sharing, SVG for documents that need to scale, WebP for smaller files on the web, and JPEG when a tool doesn't accept the others." },
            { question: "Why use 2× or 3× scale?", answer: "Higher scales render more pixels, so text stays sharp on high-resolution screens and in slides." },
            { question: "Can I make the background transparent?", answer: "Yes. Choose the transparent backdrop and export as PNG, SVG or WebP. JPEG doesn't support transparency." },
            { question: "Is my code uploaded?", answer: "No. Highlighting and rendering happen in your browser." },
        ],
        relatedHrefs: ["/html-formatter", "/json-formatter", "/editor"],
    },

    "/thread-splitter": {
        toolName: "Thread Splitter",
        pagePath: "/thread-splitter",
        what: "Thread Splitter turns long essays, release notes, or scripts into numbered posts formatted for X/Twitter (280 chars), Bluesky (300 chars), Meta Threads (500 chars), Mastodon (500 chars), or any custom character limit directly in your browser. It reserves exact space for 1/N thread counters before splitting on sentence boundaries, supports manual `---` breakpoints, and accounts for X/Twitter's 23-character t.co URL shortening.",
        steps: [
            "Paste your long-form draft into the editor, or load one of the built-in samples.",
            "Choose a target platform preset (X/Twitter, Bluesky, Threads, Mastodon) or set a custom character limit.",
            "Select post numbering placement (end, start, or none) and split mode (Smart, per-paragraph, or manual `---` dividers).",
            "Copy individual posts one by one as you publish, copy the full thread, or download thread-posts.txt.",
        ],
        errors: [
            { title: "Manual post exceeds character limit", description: "Shown in Manual split mode when a section between `---` markers is longer than the selected platform cap. Split the section with another `---` line or switch back to Smart mode." },
            { title: "Custom character limit must be between 40 and 10,000", description: "Raised when Custom limit is below 40 characters or above 10,000 characters." },
        ],
        faqs: [
            { question: "Does post numbering push a chunk over the 280-character limit?", answer: "No. In Smart and Paragraph modes, Thread Splitter reserves room for the longest index marker (for example `12/12`) before packing sentences so every generated post fits inside the chosen limit." },
            { question: "Can I choose exact split points myself?", answer: "Yes. Put `---` on its own line wherever you want a forced break — Smart mode respects manual dividers first, and Manual mode splits exclusively on `---`." },
            { question: "How does X/Twitter handle links in a thread?", answer: "X wraps every http/https link to 23 characters via t.co regardless of actual URL length. Keep 'Count URLs as 23 chars' enabled for X threads." },
        ],
        relatedHrefs: ["/youtube-chapters-formatter", "/word-counter", "/find-and-replace"],
    },

    "/youtube-chapters-formatter": {
        toolName: "Youtube Chapters Formatter",
        pagePath: "/youtube-chapters-formatter",
        what: "Youtube Chapters Formatter cleans messy editing timestamps into properly formatted YouTube video chapters right in your browser. It parses bracketed or dashed timestamps, trailing timestamps, and hour-long timestamps, lets you shift all markers forward or backward by a fixed offset, sorts chapters chronologically, and checks YouTube's requirements (starting at 0:00, at least 3 chapters, and at least 10 seconds per chapter).",
        steps: [
            "Paste your raw timestamps and chapter titles into the input editor, or load one of the built-in samples.",
            "Choose your preferred separator (space, dash, pipe, or em dash) and timestamp format (auto, zero-padded MM:SS, or H:MM:SS).",
            "Optionally enter a positive or negative second offset after trimming an intro, or supply total video duration to check the final chapter length.",
            "Review the validation checklist and chapter timeline table, then copy the formatted chapters or download youtube-chapters.txt.",
        ],
        errors: [
            { title: "YouTube requires the first chapter to start at 0:00", description: "YouTube ignores video chapters unless the very first timestamp is 0:00. Enable 'Auto-insert 0:00 Intro if missing' or adjust your first row to 0:00." },
            { title: "Chapter shorter than 10 seconds", description: "YouTube requires every chapter interval to last at least 10 seconds. Merge short intervals or adjust adjacent timestamps." },
            { title: "Applying offset puts timestamp before 0:00", description: "Raised when a negative second shift pushes a timestamp below 0:00. Reduce the negative shift or remove pre-roll entries before formatting." },
        ],
        faqs: [
            { question: "What rules does YouTube require for video chapters to appear?", answer: "Your description must include a timestamp starting at 0:00, contain at least three timestamps in ascending chronological order, and each chapter must be at least 10 seconds long." },
            { question: "Can I shift all timestamps if I trimmed the start of my video?", answer: "Yes. Enter a negative or positive integer in 'Shift offset (seconds)' to adjust every timestamp in one step." },
            { question: "Are my video notes or timestamps uploaded anywhere?", answer: "No. Everything is parsed, formatted, and validated locally inside your browser." },
        ],
        relatedHrefs: ["/word-counter", "/find-and-replace", "/time-calculator"],
    },

    "/graphql-formatter": {
        toolName: "Graphql Formatter",
        pagePath: "/graphql-formatter",
        what: "Graphql Formatter parses and reformats GraphQL queries, mutations, subscriptions, fragments, and SDL schemas in your browser. Pick 2-space, 4-space, or tab indentation and 60–120 column line wrapping, switch to Minify mode to strip comments and optional commas while preserving strings and block strings, inspect operation/definition counts, and spot syntax errors with exact line and column numbers.",
        steps: [
            "Paste a GraphQL query, mutation, fragment, or SDL schema into the input box, or load a sample or local .graphql file.",
            "Choose Format (Pretty) to indent and wrap fields, or Minify (Compact) to compress the document.",
            "Set your preferred indentation (2 spaces, 4 spaces, or tab) and line width (60–120 columns) when formatting.",
            "Check the formatted preview and operation/definition counts, or fix any syntax error highlighted by line and column.",
            "Copy the formatted GraphQL or download it as a .graphql file.",
        ],
        errors: [
            { title: "GraphQL syntax error at line X, column Y", description: "Raised when braces, parentheses, arguments, or type definitions are malformed. Jump to the reported line and column to close the block or fix the token." },
            { title: "GraphQL input exceeds 500,000 characters", description: "Large schema dumps above 500 KB are rejected so the browser stays responsive. Split the schema into smaller modules before formatting." },
        ],
        faqs: [
            { question: "Does it format both queries and GraphQL schemas (SDL)?", answer: "Yes. Queries, mutations, subscriptions, named/inline fragments, variables, directives, and SDL declarations (type, interface, input, enum, scalar, union) are all parsed and formatted cleanly." },
            { question: "What does Minify mode remove or keep?", answer: "Minify validates your GraphQL first, then strips # comments, redundant commas, and whitespace outside strings and triple-quoted block strings while keeping token boundaries intact." },
            { question: "Can I load a local .graphql or .gql file?", answer: "Yes. Click Load file to read a local .graphql, .gql, or .txt file under 512 KB straight into the editor." },
            { question: "Is my GraphQL query or schema uploaded anywhere?", answer: "No. All parsing, formatting, and minifying happen locally in your browser tab." },
        ],
        relatedHrefs: ["/json-formatter", "/yaml-formatter", "/html-formatter", "/api-client"],
    },

    "/extract-emails": {
        toolName: "Extract Emails",
        pagePath: "/extract-emails",
        what: "Extract Emails pulls every email address out of a block of text, such as a pasted document, an email thread, a web page or a spreadsheet export. It removes duplicates, can lowercase and sort the addresses, and lets you choose how they are separated, so you get a clean list ready to copy or download.",
        steps: [
            "Paste the text that contains email addresses into the Text box.",
            "Keep Remove duplicates on, and turn on Lowercase addresses if case doesn't matter to you.",
            "Choose the order and the separator for the list.",
            "Review the extracted email addresses.",
            "Copy the list or download it as a file.",
        ],
        errors: [
            { title: "No email addresses found in that text", description: "The text contains nothing shaped like name@domain.tld. Obfuscated addresses such as name [at] domain [dot] com aren't detected." },
            { title: "An address is cut short", description: "Addresses split across lines or with spaces inside can't be matched. Rejoin them in the input and extract again." },
        ],
        faqs: [
            { question: "Does it check that the addresses exist?", answer: "No. It only finds text in email format; it never contacts a mail server." },
            { question: "Can I use the list for marketing emails?", answer: "Only with the recipients' consent. Laws such as GDPR and CAN-SPAM restrict emailing people who haven't opted in." },
            { question: "Are duplicates detected regardless of case?", answer: "Turn on Lowercase addresses so Name@Example.com and name@example.com count as the same address." },
            { question: "Is the pasted text uploaded?", answer: "No. Extraction happens in your browser tab." },
        ],
        relatedHrefs: ["/email-list-cleaner", "/find-and-replace", "/word-counter"],
    },

    "/facebook-cover-image": {
        toolName: "Facebook Cover Image",
        pagePath: "/facebook-cover-image",
        what: "The Facebook Cover Image maker crops, zooms and pans a photo, or designs a banner from scratch, at the exact sizes Facebook uses: Profile and Page (851 × 315), Page HD (1640 × 624), Group (1640 × 856) and Event (1920 × 1005). Preview-only guides show the mobile safe zone and where the profile picture covers the banner, and you can add solid or gradient themes and text overlays before exporting PNG, JPEG or WebP at 1× or 2×.",
        steps: [
            "Choose the cover type: Profile/Page, Page HD, Group or Event.",
            "Upload a photo and zoom and drag it into place, or start from a solid or gradient theme.",
            "Add text and keep it inside the mobile safe-zone guide.",
            "Check that the profile picture area doesn't hide anything important.",
            "Export as PNG, JPEG or WebP at 1× or 2× and upload it to Facebook.",
        ],
        errors: [
            { title: "The file is empty or not an image", description: "Choose a JPEG, PNG or WebP photo. An empty or damaged file can't be opened." },
            { title: "Text is cut off on phones", description: "Facebook crops the sides of covers on mobile. Keep text and faces inside the safe-zone guide." },
        ],
        faqs: [
            { question: "What size is a Facebook cover photo?", answer: "Profile and Page covers display at 851 × 315 on desktop. Page HD at 1640 × 624 stays sharper on high-resolution screens." },
            { question: "Do the guides appear in the exported image?", answer: "No. The safe-zone and profile-picture guides are only shown in the preview." },
            { question: "PNG or JPEG?", answer: "PNG keeps text and logos crisp; JPEG gives smaller files for photos." },
            { question: "Are my photos uploaded?", answer: "No. Cropping and rendering happen in your browser." },
        ],
        relatedHrefs: ["/image-editor", "/image-color-picker", "/images-to-pdf"],
    },

    "/pdf-page-counter": {
        toolName: "PDF Page Counter",
        pagePath: "/pdf-page-counter",
        what: "The PDF Page Counter shows how many pages a PDF has and how large the file is, without opening it in a reader. Drop one file or several at once to get the page count and size of each, with combined totals across all of them, which is handy for print quotes, submission limits and invoices.",
        steps: [
            "Drop one or more PDF files onto the page, or choose them from your device.",
            "Read the page count and file size for each PDF.",
            "Check the combined total when you added several files.",
            "Copy the result for an email, quote or spreadsheet.",
        ],
        errors: [
            { title: "This PDF is empty", description: "The file has no content. Check that it downloaded completely and choose it again." },
            { title: "The PDF can't be read", description: "The file is damaged, isn't really a PDF, or is password-protected in a way that hides its page tree. Re-save it from the original app and try again." },
        ],
        faqs: [
            { question: "Can I count pages in many PDFs at once?", answer: "Yes. Add several files and you get each count plus the totals." },
            { question: "Does it count blank pages?", answer: "Yes. Every page in the document counts, whether or not it has content." },
            { question: "Are my PDFs uploaded?", answer: "No. Counting happens in your browser tab, so private documents stay on your device." },
        ],
        relatedHrefs: ["/pdf-page-dimensions", "/merge-pdf", "/split-pdf", "/pdf-to-text"],
    },

    "/pdf-to-text": {
        toolName: "PDF to Text",
        pagePath: "/pdf-to-text",
        what: "PDF to Text extracts the text embedded in a PDF, page by page in reading order, so you can search it, quote it or reuse it elsewhere. The extracted text appears in a preview that you can copy or download as a .txt file. It works with PDFs created from documents, such as exports from Word or Google Docs; scanned pages are images and contain no text to extract.",
        steps: [
            "Choose the PDF you want to extract text from.",
            "Wait while the text of every page is read in your browser.",
            "Review the extracted text in the preview.",
            "Copy the text, or download it as a .txt file.",
        ],
        errors: [
            { title: "No text found", description: "The PDF is probably a scan or contains only images. Run OCR (optical character recognition) on it first, then extract the text." },
            { title: "Copy failed", description: "Your browser blocked clipboard access. Select the extracted text and copy it manually." },
        ],
        faqs: [
            { question: "Will the formatting be kept?", answer: "No. The output is plain text: fonts, tables and images are dropped, and columns may be read line by line." },
            { question: "Can it read password-protected PDFs?", answer: "Only PDFs that open without a password. Remove the protection in a PDF reader first." },
            { question: "Is my PDF uploaded?", answer: "No. The text is extracted in your browser tab." },
        ],
        relatedHrefs: ["/pdf-page-counter", "/merge-pdf", "/word-counter"],
    },

    "/time-card-calculator": {
        toolName: "Time Card Calculator",
        pagePath: "/time-card-calculator",
        what: "The Time Card Calculator adds up shifts from a simple list, one per line with the date, clock-in, clock-out and optional unpaid break minutes. It totals net hours per day, splits daily overtime (after 8 hours by default) and weekly overtime (after 40 regular hours by default), can round each shift, and prices the card at your hourly rate with an overtime multiplier. Overnight shifts that end after midnight are handled automatically.",
        steps: [
            "Enter one shift per line: date, clock-in time, clock-out time and optional break minutes.",
            "Set the daily and weekly overtime thresholds if they differ from 8 and 40 hours.",
            "Choose a rounding rule if your employer rounds punches.",
            "Enter the hourly rate and overtime multiplier.",
            "Read the hours per day, regular and overtime totals and the pay, then copy the result.",
        ],
        errors: [
            { title: "A line can't be read", description: "Each line needs a date followed by two times. Use 24-hour times like 17:30 or include am/pm, and separate the parts with spaces or commas." },
            { title: "Negative or very long hours", description: "Check for a typo in a time. A clock-out earlier than the clock-in is treated as an overnight shift ending the next day." },
        ],
        faqs: [
            { question: "How is weekly overtime calculated?", answer: "Hours already counted as daily overtime don't count toward the weekly limit, so the same hour is never paid as overtime twice." },
            { question: "Are breaks paid?", answer: "Break minutes you enter are treated as unpaid and subtracted from that shift." },
            { question: "Does it follow my state's overtime law?", answer: "The thresholds are adjustable, but labour rules vary. Check local law or your employment contract for the exact rules." },
            { question: "Is my time data stored?", answer: "No. Everything is calculated in your browser tab." },
        ],
        relatedHrefs: ["/time-calculator", "/epoch-converter", "/word-counter"],
    },

    "/csv-to-xlsx": {
        toolName: "CSV to Excel",
        pagePath: "/csv-to-xlsx",
        what: "CSV to Excel converts comma-separated text into a real Excel workbook (.xlsx) that opens in Excel, Google Sheets, Numbers and LibreOffice. Paste the CSV and download the workbook; quoted fields that contain commas or line breaks are kept intact.",
        steps: [
            "Paste your CSV into the input box; the first row is usually the column headings.",
            "Check that each row has the same number of fields.",
            "Press the convert button to download table.xlsx.",
            "Open the workbook in Excel or upload it to Google Sheets.",
        ],
        errors: [
            { title: "Everything lands in one column", description: "The data is separated by semicolons or tabs, not commas. Convert the delimiter first, then paste it again." },
            { title: "Rows are misaligned", description: "A field contains a comma or line break without quotes around it. Wrap such fields in double quotes." },
        ],
        faqs: [
            { question: "Are leading zeros kept?", answer: "Values are written as they appear in the CSV; check columns like ZIP codes or IDs after opening, since spreadsheet apps may reformat numbers." },
            { question: "Can I convert Excel back to CSV?", answer: "Yes, with the Excel to CSV tool." },
            { question: "Is my data uploaded?", answer: "No. The workbook is built in your browser tab." },
        ],
        relatedHrefs: ["/xlsx-to-csv", "/excel-viewer", "/csv-viewer", "/json-formatter"],
    },

    "/xlsx-to-csv": {
        toolName: "Excel to CSV",
        pagePath: "/xlsx-to-csv",
        what: "Excel to CSV exports the sheets of an .xlsx workbook as CSV files. A workbook with one sheet downloads as a single CSV named after the sheet; a workbook with several sheets downloads as a zip containing one CSV per sheet, so no data is left behind.",
        steps: [
            "Choose the .xlsx workbook you want to convert.",
            "Press the convert button.",
            "Get the CSV for a single-sheet workbook, or sheets.zip with one CSV per sheet.",
            "Open the CSV in any spreadsheet app or import it into a database.",
        ],
        errors: [
            { title: "The file can't be read", description: "Only modern .xlsx workbooks are supported. Re-save older .xls files as .xlsx in Excel or LibreOffice first." },
            { title: "Formulas show values, not formulas", description: "CSV stores plain values, so each cell holds the last calculated result of its formula." },
        ],
        faqs: [
            { question: "What happens to formatting?", answer: "CSV has no formatting, colours, merged cells or charts; only cell values are exported." },
            { question: "Why did I get a zip file?", answer: "Your workbook has more than one sheet, and CSV can only hold one table, so each sheet becomes its own CSV." },
            { question: "Is my workbook uploaded?", answer: "No. It is read and converted in your browser tab." },
        ],
        relatedHrefs: ["/csv-to-xlsx", "/excel-viewer", "/excel-to-pdf", "/csv-viewer"],
    },

    "/excel-viewer": {
        toolName: "Excel Viewer",
        pagePath: "/excel-viewer",
        what: "The Excel Viewer opens an .xlsx workbook in your browser and shows each sheet as a table, without Excel or an account. Switch between sheets to read their contents, which is useful on a computer without Office or for a quick look at a file someone sent you.",
        steps: [
            "Choose the .xlsx workbook you want to open.",
            "Wait a moment while the workbook is read.",
            "Switch between sheets with the buttons above the table.",
            "Scroll the table to read the rows.",
        ],
        errors: [
            { title: "The workbook can't be opened", description: "The file may be an older .xls file, password-protected or damaged. Save it as .xlsx without a password and try again." },
            { title: "Formulas show results only", description: "The viewer displays the stored value of each cell, not the formula behind it." },
        ],
        faqs: [
            { question: "Can I edit the workbook?", answer: "No, the viewer is read-only. Use Excel to CSV to get editable data." },
            { question: "Are charts and images shown?", answer: "No. Only cell values are displayed." },
            { question: "Is the file uploaded?", answer: "No. The workbook is opened in your browser tab and nothing is sent to a server." },
        ],
        relatedHrefs: ["/xlsx-to-csv", "/excel-to-pdf", "/csv-to-xlsx", "/csv-viewer"],
    },

    "/excel-to-pdf": {
        toolName: "Excel to PDF",
        pagePath: "/excel-to-pdf",
        what: "Excel to PDF prints a CSV file or an Excel sheet as a PDF table, ready to share, email or archive. The table is laid out across pages automatically so anyone can read it without a spreadsheet app.",
        steps: [
            "Choose the .xlsx workbook or .csv file.",
            "Press the convert button.",
            "Download the PDF and check the table.",
            "Share or print the PDF.",
        ],
        errors: [
            { title: "The file can't be read", description: "Use a .csv file or a modern .xlsx workbook. Re-save older .xls files as .xlsx first." },
            { title: "Columns are very narrow", description: "Wide sheets with many columns are squeezed to fit the page. Remove columns you don't need and convert again." },
        ],
        faqs: [
            { question: "Is cell formatting kept?", answer: "No. The PDF shows cell values in a plain table; colours, fonts and charts aren't carried over." },
            { question: "Can I convert CSV files too?", answer: "Yes. Both .csv and .xlsx files are accepted." },
            { question: "Is my spreadsheet uploaded?", answer: "No. The PDF is created in your browser tab." },
        ],
        relatedHrefs: ["/excel-viewer", "/xlsx-to-csv", "/merge-pdf", "/images-to-pdf"],
    },

    "/zip-maker": {
        toolName: "Zip Maker",
        pagePath: "/zip-maker",
        what: "Zip Maker packs files into a single .zip archive in your browser. Add as many files as you like and download archive.zip, which every operating system can open without extra software. It is a quick way to bundle files for email or upload without installing an archiver.",
        steps: [
            "Add the files you want to include.",
            "Check the list of files to be archived.",
            "Press the button to create and download archive.zip.",
            "Send or upload the zip; the recipient can open it with the built-in tools on Windows, macOS or Linux.",
        ],
        errors: [
            { title: "Add a file first", description: "The archive needs at least one file. Choose or drop files, then create the zip again." },
            { title: "The browser runs out of memory", description: "Very large files are held in memory while zipping. Split the job into several smaller archives." },
        ],
        faqs: [
            { question: "Can I password-protect the zip?", answer: "Not with this tool. Archives are created without encryption." },
            { question: "Can I add folders?", answer: "Add the files themselves; they are stored at the top level of the archive." },
            { question: "Are my files uploaded?", answer: "No. The archive is built in your browser tab and downloaded straight to your device." },
            { question: "How do I open a zip?", answer: "Double-click it on most systems, or use the Zip Extractor tool." },
        ],
        relatedHrefs: ["/zip-extractor", "/merge-pdf", "/images-to-pdf"],
    },

    "/video-to-mp3": {
        toolName: "Video To MP3",
        pagePath: "/video-to-mp3",
        what: "Video To MP3 extracts audio from video or audio files and encodes a real MP3 track directly in your browser. Choose a constant bitrate from 64 to 320 kbps, keep stereo or downmix to mono, trim a start and end range, optionally peak-normalize quiet audio to -1 dBFS, and preview the encoded MP3 player before downloading.",
        steps: [
            "Drop a video or audio file (MP4, WebM, MOV, MKV, WAV, M4A, OGG, FLAC, MP3) onto the page or click to choose one.",
            "Pick an MP3 bitrate (192 kbps default) and audio channel mode (Auto, Stereo, or Mono).",
            "Optionally enter start and end trim times in seconds or turn on peak normalization.",
            "Click Convert to MP3 to decode and encode the audio track inside a Web Worker with live progress.",
            "Listen to the encoded MP3 preview player and click Download to save the .mp3 file.",
        ],
        errors: [
            { title: "Could not extract an audio track from this file", description: "Either the video has no audio stream, or the file uses an audio codec your browser cannot decode. Try converting to WebM or MP4 (H.264/AAC) first." },
            { title: "End time must be strictly after the start time", description: "Check the Start time and End time inputs in seconds so the start timestamp comes before the end timestamp and stays within the media duration." },
        ],
        faqs: [
            { question: "Does Video To MP3 upload my video to a server?", answer: "No. Decoding runs via the Web Audio API and MP3 frame encoding runs in a local Web Worker inside your browser tab." },
            { question: "Which MP3 bitrates are supported?", answer: "You can choose 64, 96, 128, 192, 256, or 320 kbps constant bitrate MP3 output." },
            { question: "Can I extract just part of a video as MP3?", answer: "Yes. Enter Start time and End time in seconds before clicking Convert to MP3." },
            { question: "Why does conversion fail on some MOV or MKV files?", answer: "Browsers only decode codecs they natively support. If your browser cannot decode an exotic codec like AC-3 or DTS, convert the track with a desktop tool first." },
        ],
        relatedHrefs: ["/video-converter", "/stereo-mono-converter", "/video-to-gif"],
    },
};
