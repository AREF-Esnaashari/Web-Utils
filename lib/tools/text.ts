import { bubbleText } from "@/lib/bubble-text";
import { runCatalogText } from "@/lib/catalog/text";
import { extractEmailsFromText, type ExtractEmailsSeparator, type ExtractEmailsSort } from "@/lib/extract-emails";
import { cleanEmailList } from "@/lib/email-list-cleaner";

import { findAndReplace as localFindAndReplace } from "@/lib/find-and-replace";

import { htmlToMarkdown as convertHtmlToMarkdown } from "@/lib/html-to-markdown";
import { youtubeChaptersToText } from "@/lib/youtube-chapters-formatter";
import { socialCharacterSummaryToText } from "@/lib/social-character-counter";
import { threadSplitterToText } from "@/lib/thread-splitter";


export function lineNumbers(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("line-numbers", text, fields);
}

export function addPrefixSuffix(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("add-prefix-suffix", text, fields);
}

export function asciiArtBanner(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("ascii-art-banner", text, fields);
}

export function brailleTranslator(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("braille-translator", text, fields);
}

export function classicalCiphers(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("classical-ciphers", text, fields);
}

export function duplicateWordFinder(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("duplicate-word-finder", text, fields);
}

export function extractEmails(text: string, fields: Record<string, string> = {}): string {
    const sort = fields.sort as ExtractEmailsSort | undefined;
    const separator = fields.separator as ExtractEmailsSeparator | undefined;
    return extractEmailsFromText(text, {
        unique: fields.unique !== "false",
        lowercase: fields.lowercase === "true",
        sort: sort === "alphabetical" || sort === "domain" ? sort : "original",
        separator: separator === "comma" || separator === "semicolon" || separator === "space" ? separator : "newline",
    }).text;
}

export function emailListCleaner(text: string, fields: Record<string, string> = {}): string {
    return cleanEmailList(text, {
        lowercase: fields.lowercase !== "false",
        removeDuplicates: fields.removeDuplicates !== "false",
        removeRoleAddresses: fields.removeRoleAddresses === "true",
        sort: fields.sort === "true",
    }).emails.join("\n");
}

export function epubToText(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("epub-to-text", text, fields);
}

/**
 * fields.a / fields.find: text to find; fields.b / fields.replace: replacement.
 * Optional "true"/"false" flags: caseSensitive (default true), replaceAll
 * (default true), wholeWord, regex.
 */
export function findAndReplace(text: string, fields: Record<string, string> = {}): string {
    const flag = (value: string | undefined, fallback: boolean) => (value === undefined || value === "" ? fallback : /^(true|1|yes|on)$/i.test(value));
    const result = localFindAndReplace(text, fields.a ?? fields.find ?? "", fields.b ?? fields.replace ?? "", {
        caseSensitive: flag(fields.caseSensitive, true),
        replaceAll: flag(fields.replaceAll, true),
        wholeWord: flag(fields.wholeWord, false),
        useRegex: flag(fields.regex, false),
    });
    if (result.error) throw new Error(result.error);
    return result.text;
}

export function htmlToMarkdown(text: string, fields: Record<string, string> = {}): string {
    void fields;
    return convertHtmlToMarkdown(text);
}

export function joinSplitLines(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("join-split-lines", text, fields);
}

export function letterFrequency(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("letter-frequency", text, fields);
}

export function loremIpsumGenerator(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("lorem-ipsum-generator", text, fields);
}

export function mailMerge(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("mail-merge", text, fields);
}

export function markdownDiff(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("markdown-diff", text, fields);
}

export function markdownEditor(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("markdown-editor", text, fields);
}

export function markdownFormatter(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("markdown-formatter", text, fields);
}

export function markdownLinkExtractor(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("markdown-link-extractor", text, fields);
}

export function markdownTableGenerator(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("markdown-table-generator", text, fields);
}

export function markdownTocGenerator(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("markdown-toc-generator", text, fields);
}

export function markdownToHtml(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("markdown-to-html", text, fields);
}

export function morseCodeTranslator(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("morse-code-translator", text, fields);
}

export function natoPhoneticAlphabet(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("nato-phonetic-alphabet", text, fields);
}

export function palindromeChecker(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("palindrome-checker", text, fields);
}

export function removeDiacritics(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("remove-diacritics", text, fields);
}

export function repeatedPhraseFinder(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("repeated-phrase-finder", text, fields);
}

export function reverseText(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("reverse-text", text, fields);
}

export function richTextToMarkdown(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("rich-text-to-markdown", text, fields);
}

export function rot13(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("rot13", text, fields);
}

export function slugGenerator(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("slug-generator", text, fields);
}

export function smartQuotesToStraight(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("smart-quotes-to-straight", text, fields);
}

export function stripHtmlTags(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("strip-html-tags", text, fields);
}

export function textAnalyzer(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("text-analyzer", text, fields);
}

export function textCleaner(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("text-cleaner", text, fields);
}

export function textDiff(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("text-diff", text, fields);
}

export function textRepeater(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("text-repeater", text, fields);
}

export function transliterator(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("transliterator", text, fields);
}

export function typingSpeedTest(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("typing-speed-test", text, fields);
}

export function unicodeNormalizer(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("unicode-normalizer", text, fields);
}

export function whitespaceVisualizer(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("whitespace-visualizer", text, fields);
}

export function wordCloudGenerator(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("word-cloud-generator", text, fields);
}

export function wordWrap(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("word-wrap", text, fields);
}

export function camelCase(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("camel-case", text, fields);
}

export function characterCounter(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("character-counter", text, fields);
}

export function constantCase(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("constant-case", text, fields);
}

export function dotCase(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("dot-case", text, fields);
}

export function extractHashtags(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("extract-hashtags", text, fields);
}

export function extractMentions(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("extract-mentions", text, fields);
}

export function extractNumbers(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("extract-numbers", text, fields);
}

export function extractPhoneNumbers(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("extract-phone-numbers", text, fields);
}

export function kebabCase(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("kebab-case", text, fields);
}

export function lineCounter(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("line-counter", text, fields);
}

export function lowercase(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("lowercase", text, fields);
}

export function paragraphCounter(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("paragraph-counter", text, fields);
}

export function pascalCase(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("pascal-case", text, fields);
}

export function pathCase(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("path-case", text, fields);
}

export function readingTimeCalculator(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("reading-time-calculator", text, fields);
}

export function removeDuplicateLines(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("remove-duplicate-lines", text, fields);
}

export function removeEmptyLines(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("remove-empty-lines", text, fields);
}

export function removeExtraSpaces(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("remove-extra-spaces", text, fields);
}

export function reverseLines(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("reverse-lines", text, fields);
}

export function sentenceCase(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("sentence-case", text, fields);
}

export function sentenceCounter(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("sentence-counter", text, fields);
}

export function shuffleLines(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("shuffle-lines", text, fields);
}

export function snakeCase(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("snake-case", text, fields);
}

export function sortLines(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("sort-lines", text, fields);
}

export function titleCase(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("title-case", text, fields);
}

export function trimWhitespace(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("trim-whitespace", text, fields);
}

export function uppercase(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("uppercase", text, fields);
}

export function extractUrls(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("extract-urls", text, fields);
}

export function blankCharacterCopier(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("blank-character-copier", text, fields);
}

export function emailSubjectTester(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("email-subject-tester", text, fields);
}

export function emojiPicker(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("emoji-picker", text, fields);
}

export function fancyTextGenerator(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("fancy-text-generator", text, fields);
}

export function fancyToPlainText(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("fancy-to-plain-text", text, fields);
}

export function hashtagFormatter(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("hashtag-formatter", text, fields);
}

export function hashtagSuggester(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("hashtag-suggester", text, fields);
}

export function headlineAnalyzer(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("headline-analyzer", text, fields);
}

export function captionFormatter(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("caption-formatter", text, fields);
}

export function keywordDensityChecker(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("keyword-density-checker", text, fields);
}

export function linkInBioBuilder(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("link-in-bio-builder", text, fields);
}

export function metaTagGenerator(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("meta-tag-generator", text, fields);
}

export function openGraphPreview(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("open-graph-preview", text, fields);
}

export function qrCodeGenerator(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("qr-code-generator", text, fields);
}

export function robotsTxtGenerator(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("robots-txt-generator", text, fields);
}

export function rssFeedViewer(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("rss-feed-viewer", text, fields);
}

export function schemaMarkupGenerator(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("schema-markup-generator", text, fields);
}

export function serpSnippetPreview(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("serp-snippet-preview", text, fields);
}

export function shortVideoSafeZones(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("short-video-safe-zones", text, fields);
}

export function sitemapXmlGenerator(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("sitemap-xml-generator", text, fields);
}

export function socialCharacterCounter(text: string): string {
    return socialCharacterSummaryToText(text);
}

export function threadSplitter(text: string, fields: Record<string, string> = {}): string {
    return threadSplitterToText(text, fields);
}

export function youtubeChaptersFormatter(text: string, fields: Record<string, string> = {}): string {
    return youtubeChaptersToText(text, fields);
}

export function boldTextGenerator(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("bold-text-generator", text, fields);
}

export function bubbleTextGenerator(text: string, fields: Record<string, string> = {}): string {
    return bubbleText(text, { style: fields.style });
}

export function cursiveTextGenerator(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("cursive-text-generator", text, fields);
}

export function italicTextGenerator(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("italic-text-generator", text, fields);
}

export function lineBreakFormatter(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("line-break-formatter", text, fields);
}

export function smallCapsGenerator(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("small-caps-generator", text, fields);
}

export function strikethroughText(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("strikethrough-text", text, fields);
}

export function upsideDownText(text: string, fields: Record<string, string> = {}): string {
    return runCatalogText("upside-down-text", text, fields);
}
