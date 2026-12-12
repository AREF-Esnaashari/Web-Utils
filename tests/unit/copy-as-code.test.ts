import { describe, expect, it } from "vitest";
import { copyAsCode, wrapAsFencedCode } from "@/lib/copy-as-code";

describe("wrapAsFencedCode", () => {
    it("wraps with a language tag so chats render a code block", () => {
        expect(wrapAsFencedCode("hello", "javascript")).toBe("```javascript\nhello\n```");
    });

    it("lengthens the fence when the body already contains backticks", () => {
        expect(wrapAsFencedCode("use ```json inside", "markdown")).toBe("````markdown\nuse ```json inside\n````");
    });
});

describe("copyAsCode", () => {
    it("pretty-prints JSON and fences it as json", () => {
        expect(copyAsCode('{"name":"Web Utils","ok":true}', "json")).toBe(
            '```json\n{\n  "name": "Web Utils",\n  "ok": true\n}\n```',
        );
    });

    it("leaves invalid JSON as-is but still fences it", () => {
        expect(copyAsCode("{not json", "json")).toBe("```json\n{not json\n```");
    });

    it("fences other formats without rewriting them", () => {
        expect(copyAsCode("const x=1", "javascript")).toBe("```javascript\nconst x=1\n```");
        expect(copyAsCode("<p>hi</p>", "html")).toBe("```html\n<p>hi</p>\n```");
        expect(copyAsCode("fn main() {}", "golang")).toBe("```go\nfn main() {}\n```");
        expect(copyAsCode("<Foo />", "react")).toBe("```tsx\n<Foo />\n```");
    });
});
