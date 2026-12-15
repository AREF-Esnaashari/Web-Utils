"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.findAndReplace = findAndReplace;
function findAndReplace(text, find, replace, options = { caseSensitive: true, replaceAll: true }) {
    if (find === "") {
        return { text, count: 0, error: "Find string cannot be empty" };
    }
    let pattern;
    let flags = options.caseSensitive ? "g" : "gi";
    if (options.replaceAll) {
        pattern = new RegExp(find.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), flags);
        const matches = text.match(pattern);
        const count = matches ? matches.length : 0;
        const newText = text.replace(pattern, replace);
        return { text: newText, count };
    }
    else {
        pattern = new RegExp(find.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), options.caseSensitive ? "g" : "gi");
        const match = text.match(pattern);
        const count = match ? 1 : 0;
        const newText = text.replace(pattern, replace);
        return { text: newText, count };
    }
}
