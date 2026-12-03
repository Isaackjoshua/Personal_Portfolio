export const THEME_KEY = "portfolio-theme";

/**
 * Runs during HTML parsing, before first paint, so a saved light theme never
 * flashes dark. Client-side navigations to "/" are covered by the effect in
 * PortfolioHeader instead, since inline scripts don't run on soft navigation.
 */
export const themeScript = `try{var t=localStorage.getItem("${THEME_KEY}");document.documentElement.dataset.theme=t==="light"||t==="dark"?t:(matchMedia("(prefers-color-scheme: light)").matches?"light":"dark")}catch(e){document.documentElement.dataset.theme="dark"}`;
