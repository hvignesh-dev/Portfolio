/** Must match --ground in globals.css. Browsers use it for their own bars. */
export const THEME_COLOR = { dark: "#0e2b28", light: "#e9f0ec" } as const;

export type Theme = keyof typeof THEME_COLOR;

const STORAGE_KEY = "theme";

export function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", THEME_COLOR[theme]);
}

export function saveTheme(theme: Theme) {
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Storage can be blocked. The choice then lasts until the page is reloaded.
  }
}

/**
 * Runs in <head> before first paint, so the page never flashes the wrong theme.
 * It also adds the theme-color tag: in the page metadata, Next.js would put the
 * fixed colour back on every navigation.
 */
export const THEME_SCRIPT = `(function(){var t="dark";try{if(localStorage.getItem("${STORAGE_KEY}")==="light")t="light"}catch(e){}document.documentElement.dataset.theme=t;var m=document.createElement("meta");m.name="theme-color";m.content=${JSON.stringify(THEME_COLOR)}[t];document.head.appendChild(m)})()`;
