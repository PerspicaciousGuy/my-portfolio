/** Light by default. The visitor's choice is kept in localStorage. */
export const THEME_KEY = "hb-theme";

/** Runs before first paint so the dark theme never flashes light. */
export const THEME_SCRIPT = `(function(){try{if(localStorage.getItem(${JSON.stringify(
  THEME_KEY,
)})==="dark"){document.documentElement.classList.add("dark")}}catch(e){}})();`;
