import { runCatalogTool } from "@/lib/catalog-ops";

export function dotenvIniConverter(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("dotenv-ini-converter", { files, fields, text });
}

export function averageCalculator(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("average-calculator", { files, fields, text });
}

export function csvAnalyzer(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("csv-analyzer", { files, fields, text });
}

export function csvCleaner(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("csv-cleaner", { files, fields, text });
}

export function csvDelimiterConverter(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("csv-delimiter-converter", { files, fields, text });
}

export function csvDiff(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("csv-diff", { files, fields, text });
}

export function csvDuplicateRows(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("csv-duplicate-rows", { files, fields, text });
}

export function csvFormatter(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("csv-formatter", { files, fields, text });
}

export function csvJoin(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("csv-join", { files, fields, text });
}

export function csvMergeColumns(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("csv-merge-columns", { files, fields, text });
}

export function csvMissingValues(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("csv-missing-values", { files, fields, text });
}

export function csvPivotTable(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("csv-pivot-table", { files, fields, text });
}

export function csvRandomSample(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("csv-random-sample", { files, fields, text });
}

export function csvSortFilter(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("csv-sort-filter", { files, fields, text });
}

export function csvSplitColumn(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("csv-split-column", { files, fields, text });
}

export function csvSplitter(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("csv-splitter", { files, fields, text });
}

export function csvJsonConverter(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("csv-json-converter", { files, fields, text });
}

export function csvToSql(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("csv-to-sql", { files, fields, text });
}

export function csvTranspose(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("csv-transpose", { files, fields, text });
}

export function csvValidator(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("csv-validator", { files, fields, text });
}

export function frequencyCounter(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("frequency-counter", { files, fields, text });
}

export function geojsonViewer(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("geojson-viewer", { files, fields, text });
}

export function gpxKmlGeojsonConverter(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("gpx-kml-geojson-converter", { files, fields, text });
}

export function htmlTableToCsv(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("html-table-to-csv", { files, fields, text });
}

export function jsonDiff(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("json-diff", { files, fields, text });
}

export function jsonFlatten(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("json-flatten", { files, fields, text });
}

export function jsonSortKeys(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("json-sort-keys", { files, fields, text });
}

export function jsonMinifier(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("json-minifier", { files, fields, text });
}

export function jsonSchemaGenerator(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("json-schema-generator", { files, fields, text });
}

export function jsonStringEscape(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("json-string-escape", { files, fields, text });
}

export function jsonToSql(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("json-to-sql", { files, fields, text });
}

export function jsonToXml(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("json-to-xml", { files, fields, text });
}

export function jsonValidator(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("json-validator", { files, fields, text });
}

export function json5ToJson(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("json5-to-json", { files, fields, text });
}

export function jsonpathTester(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("jsonpath-tester", { files, fields, text });
}

export function linearRegressionCalculator(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("linear-regression-calculator", { files, fields, text });
}

export function mockDataGenerator(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("mock-data-generator", { files, fields, text });
}

export function ndjsonConverter(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("ndjson-converter", { files, fields, text });
}

export function normalDistributionCalculator(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("normal-distribution-calculator", { files, fields, text });
}

export function parquetViewer(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("parquet-viewer", { files, fields, text });
}

export function percentileCalculator(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("percentile-calculator", { files, fields, text });
}

export function sqlInClauseGenerator(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("sql-in-clause-generator", { files, fields, text });
}

export function sqlInsertGenerator(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("sql-insert-generator", { files, fields, text });
}

export function standardDeviationCalculator(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("standard-deviation-calculator", { files, fields, text });
}

export function statisticsCalculator(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("statistics-calculator", { files, fields, text });
}

export function tableFormatConverter(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("table-format-converter", { files, fields, text });
}

export function tomlJsonConverter(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("toml-json-converter", { files, fields, text });
}

export function weightedAverageCalculator(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("weighted-average-calculator", { files, fields, text });
}

export function xmlToJson(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("xml-to-json", { files, fields, text });
}

export function xmlValidator(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("xml-validator", { files, fields, text });
}

export function xpathTester(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("xpath-tester", { files, fields, text });
}

export function yamlJsonConverter(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("yaml-json-converter", { files, fields, text });
}

export function csvToTsv(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("csv-to-tsv", { files, fields, text });
}

export function jsonStringUnescape(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("json-string-unescape", { files, fields, text });
}

export function jsonToCsv(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("json-to-csv", { files, fields, text });
}

export function jsonUnflatten(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("json-unflatten", { files, fields, text });
}

export function mockCsvGenerator(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("mock-csv-generator", { files, fields, text });
}

export function mockJsonGenerator(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("mock-json-generator", { files, fields, text });
}

export function tsvToCsv(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("tsv-to-csv", { files, fields, text });
}

