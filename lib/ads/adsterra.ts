/**
 * Adsterra banner units for webutils.site (Adsterra site ID 6292106).
 *
 * Adsterra's embed snippet sets a page-global `atOptions` and then loads an
 * invoke script, so two banners on one page overwrite each other. Each banner
 * therefore runs in its own srcdoc iframe (see AdsterraBanner).
 */
export type AdsterraUnit = {
    key: string;
    width: number;
    height: number;
};

export const ADSTERRA_UNITS = {
    leaderboard: { key: "db1848eecf00fe28986d7225db5a0ef3", width: 728, height: 90 },
    rectangle: { key: "c36e29181b4944f7981903e0f11f2048", width: 300, height: 250 },
    skyscraper: { key: "65f1c0ea05de8a66a26bf0e684e6c2a0", width: 160, height: 600 },
} as const satisfies Record<string, AdsterraUnit>;

export const ADSTERRA_SCRIPT_ORIGIN = "https://bauval.org";

/** Message the banner frame posts to its parent once it knows the outcome. */
export const ADSTERRA_MESSAGE_SOURCE = "webutils-adsterra";

/** The widest unit that fits the available width, or null when none fits. */
export function pickAdsterraUnit(availableWidth: number): AdsterraUnit | null {
    if (availableWidth >= ADSTERRA_UNITS.leaderboard.width) return ADSTERRA_UNITS.leaderboard;
    if (availableWidth >= ADSTERRA_UNITS.rectangle.width) return ADSTERRA_UNITS.rectangle;
    return null;
}

/**
 * The tall unit for the right-hand rail beside centered tools (160x600
 * skyscraper, "160x600_1" in the Adsterra dashboard). Where the rail is too
 * narrow for it, the rail shows nothing.
 */
export const ADSTERRA_RAIL_UNIT: AdsterraUnit | null = ADSTERRA_UNITS.skyscraper;

/** Space kept between the rail ad and the content or window edge, in px. */
export const RAIL_GUTTER = 24;

/** The unit for a rail of this width: the tall unit when set and it fits, else the rectangle, else none. */
export function pickRailUnit(railWidth: number, tallUnit: AdsterraUnit | null = ADSTERRA_RAIL_UNIT): AdsterraUnit | null {
    const usable = railWidth - 2 * RAIL_GUTTER;
    if (tallUnit && usable >= tallUnit.width) return tallUnit;
    if (usable >= ADSTERRA_UNITS.rectangle.width) return ADSTERRA_UNITS.rectangle;
    return null;
}

/**
 * The document for one banner's iframe: Adsterra's snippet, plus a reporter
 * that tells the parent whether an ad frame appeared ("filled") or the script
 * failed or rendered nothing, e.g. blocked by an ad blocker ("empty").
 */
export function buildAdsterraDocument(unit: AdsterraUnit): string {
    if (!/^[a-f0-9]{32}$/.test(unit.key)) throw new Error(`Invalid Adsterra key: ${unit.key}`);
    const options = JSON.stringify({ key: unit.key, format: "iframe", height: unit.height, width: unit.width, params: {} });
    return `<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;padding:0;overflow:hidden;background:transparent}</style></head><body>
<script>
var reported = false;
function report(status) {
  if (reported) return;
  reported = true;
  parent.postMessage({ source: "${ADSTERRA_MESSAGE_SOURCE}", status: status }, "*");
}
function check() {
  var frame = document.querySelector("iframe");
  report(frame && frame.offsetHeight > 0 ? "filled" : "empty");
}
window.addEventListener("load", function () { setTimeout(check, 1500); });
setTimeout(check, 10000);
window.atOptions = ${options};
</script>
<script data-cfasync="false" src="${ADSTERRA_SCRIPT_ORIGIN}/22/${unit.key}" onerror="report('empty')"></script>
</body></html>`;
}
