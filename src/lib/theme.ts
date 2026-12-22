const THEME_KEY = "hb-theme";

/**
 * Runs before first paint so a dark-theme visitor never sees a white flash.
 * Light until the visitor picks. "auto" is no longer offered, but earlier
 * visitors may have it stored: it is dark from 18:30 to 06:30.
 */
export const THEME_SCRIPT = `(function(){try{var s=localStorage.getItem("${THEME_KEY}"),d=new Date(),h=d.getHours()+d.getMinutes()/60;if(s==="night"||(s==="auto"&&(h<6.5||h>=18.5))){var r=document.documentElement;r.classList.add("dark");r.style.colorScheme="dark"}}catch(e){}})();`;

export function toggleTheme() {
  const root = document.documentElement;
  const dark = root.classList.toggle("dark");
  root.style.colorScheme = dark ? "dark" : "light";
  try {
    localStorage.setItem(THEME_KEY, dark ? "night" : "day");
  } catch {
    // Private mode: the choice just won't persist.
  }
}
