/**
 * Whether an AdSense <ins> slot will stay empty, so its "Advertisement" label
 * and reserved space can be removed instead of leaving a blank box.
 *
 * - `data-ad-status="unfilled"`: AdSense answered with no ad (a site still under
 *   review, no matching demand).
 * - The <ins> itself computes to `display: none`: an ad blocker or browser
 *   tracking protection hid it (it sets `display: none !important` inline or
 *   through a cosmetic filter). Our own markup always renders it as a block.
 *
 * A slot inside a hidden parent (a collapsed panel, a breakpoint) still
 * computes to `display: block` itself, so it is not treated as empty.
 */
export function isEmptyAdSlot(adStatus: string | null, ownDisplay: string): boolean {
    return adStatus === "unfilled" || ownDisplay === "none";
}
