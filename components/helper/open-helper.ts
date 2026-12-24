/** Any button on a page can open the helper, already set to that page's problem. */
export const OPEN_HELPER = "metro:open-helper";
export const openHelper = () => window.dispatchEvent(new Event(OPEN_HELPER));
