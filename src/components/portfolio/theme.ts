export const THEME_KEY = "portfolio-theme";

/**
 * Runs during HTML parsing, before first paint, so a saved dark theme never
 * flashes light. Light is the default; dark applies only when the visitor has
 * chosen it with the header toggle.
 */
export const themeScript = `try{var t=localStorage.getItem("${THEME_KEY}");document.documentElement.dataset.theme=t==="dark"?"dark":"light"}catch(e){document.documentElement.dataset.theme="light"}`;
